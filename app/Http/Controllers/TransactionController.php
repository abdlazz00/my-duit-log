<?php

namespace App\Http\Controllers;

use App\Models\Category;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;
use Inertia\Inertia;
use App\Models\Transaction;
use App\Actions\Transactions\CreateTransactionAction;

class TransactionController extends Controller
{
    public function index()
    {
        $categories = Category::all();

        $transactions = Transaction::with('category')
            ->where('user_id', auth()->id())
            ->latest('transaction_date')
            ->take(10)
            ->get();

        $income = Transaction::where('user_id', auth()->id())->where('type', 'income')->sum('amount');
        $expense = Transaction::where('user_id', auth()->id())->where('type', 'expense')->sum('amount');
        $balance = $income - $expense;

        return Inertia::render('Dashboard', [
            'transactions' => $transactions,
            'balance' => $balance,
            'monthlyIncome' => $income,
            'monthlyExpense' => $expense,
            'categories' => $categories,
        ]);
    }

    public function store(Request $request, CreateTransactionAction $createTransaction)
    {
        // Validasi data masuk
        $validated = $request->validate([
            'id' => 'nullable|uuid',
            'category_id' => 'required|uuid|exists:categories,id',
            'type' => 'required|in:income,expense',
            'amount' => 'required|integer|min:1',
            'note' => 'nullable|string|max:255',
            'transaction_date' => 'nullable|date',
        ]);

        $createTransaction->execute($validated, auth()->id());

        return redirect()->back()->with('success', 'Catatan berhasil disimpan!');
    }

    public function history(Request $request)
    {
        // Ambil filter bulan & tahun dari request, default ke bulan ini
        $month = $request->input('month', now()->month);
        $year = $request->input('year', now()->year);

        // Ambil transaksi khusus bulan tersebut
        $transactions = Transaction::with('category')
            ->where('user_id', auth()->id())
            ->whereMonth('transaction_date', $month)
            ->whereYear('transaction_date', $year)
            ->orderBy('transaction_date', 'desc')
            ->get();

        return Inertia::render('History', [
            'transactions' => $transactions,
            'currentMonth' => (int) $month,
            'currentYear' => (int) $year,
            'categories' => Category::all(),
        ]);
    }

    public function statistics(Request $request)
    {
        $month = $request->input('month', now()->month);
        $year = $request->input('year', now()->year);

        // Total Pemasukan & Pengeluaran Bulan Tersebut
        $income = Transaction::where('user_id', auth()->id())
            ->whereMonth('transaction_date', $month)
            ->whereYear('transaction_date', $year)
            ->where('type', 'income')
            ->sum('amount');

        $expense = Transaction::where('user_id', auth()->id())
            ->whereMonth('transaction_date', $month)
            ->whereYear('transaction_date', $year)
            ->where('type', 'expense')
            ->sum('amount');

        // Kelompokkan pengeluaran per kategori + hitung persentasenya
        $expenseByCategory = Transaction::with('category')
            ->where('user_id', auth()->id())
            ->whereMonth('transaction_date', $month)
            ->whereYear('transaction_date', $year)
            ->where('type', 'expense')
            ->selectRaw('category_id, sum(amount) as total')
            ->groupBy('category_id')
            ->orderByDesc('total')
            ->get()
            ->map(function ($item) use ($expense) {
                return [
                    'id' => $item->category_id,
                    'category_name' => $item->category ? $item->category->name : 'Lainnya',
                    'icon' => $item->category ? $item->category->icon : '💸',
                    'total' => $item->total,
                    'percentage' => $expense > 0 ? round(($item->total / $expense) * 100) : 0
                ];
            });

        return Inertia::render('Statistics', [
            'currentMonth' => (int) $month,
            'currentYear' => (int) $year,
            'income' => $income,
            'expense' => $expense,
            'expenseByCategory' => $expenseByCategory,
            'categories' => Category::all(),
        ]);
    }

    public function profile()
    {
        return Inertia::render('Profile', [
            'user' => auth()->user(),
            'categories' => Category::all(),
        ]);
    }

    // Method untuk menerima data sinkronisasi dari HP
    public function sync(Request $request)
    {
        $transactions = $request->input('transactions', []);

        if (empty($transactions)) {
            return response()->json(['message' => 'Tidak ada data untuk disinkronisasi']);
        }

        foreach ($transactions as $trx) {
            if (!Transaction::where('id', $trx['id'])->exists()) {
                Transaction::create([
                    'id' => $trx['id'],
                    'user_id' => auth()->id(),
                    'category_id' => $trx['category_id'],
                    'type' => $trx['type'],
                    'amount' => $trx['amount'],
                    'note' => $trx['note'] ?? null,
                    'transaction_date' => now(),
                ]);
            }
        }

        return response()->json(['message' => 'Sinkronisasi berhasil!', 'count' => count($transactions)]);
    }

    public function destroy(Transaction $transaction)
    {
        if ($transaction->user_id !== auth()->id()) {
            abort(403);
        }
        $transaction->delete();

        return redirect()->back()->with('success', 'Catatan berhasil dihapus!');
    }

    public function scanReceipt(Request $request)
    {
        $request->validate([
            'receipt' => ['required', 'image', 'max:5120'],
        ]);

        $image = $request->file('receipt');
        $imageData = base64_encode(file_get_contents($image->getRealPath()));
        $mimeType = $image->getMimeType();

        $apiKey = env('GEMINI_API_KEY');

        if (empty($apiKey)) {
            return response()->json(['error' => 'API Key Gemini belum terbaca di Laravel! Coba jalankan php artisan config:clear'], 500);
        }

        $url = "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key={$apiKey}";

        $prompt = 'Kamu adalah asisten pencatat keuangan pintar. Baca struk belanja di foto ini. ' .
            'Tugasmu: 1) Cari total belanjanya (hanya angka bulat, tanpa titik/koma/Rp). 2) Tebak kategori pengeluarannya (misal: Belanja, Makan, Transportasi). 3) Buat catatan singkat (misal nama tokonya). ' .
            'Kembalikan jawabanmu HANYA dalam format JSON dengan key: "amount" (integer), "category" (string), "note" (string). Jangan tambahkan teks lain, jangan gunakan block markdown.';

        try {
            $response = Http::withoutVerifying()
                ->timeout(30)
                ->post($url, [
                    'contents' => [
                        [
                            'parts' => [
                                ['text' => $prompt],
                                [
                                    'inlineData' => [
                                        'mimeType' => $mimeType,
                                        'data' => $imageData,
                                    ]
                                ]
                            ]
                        ]
                    ]
                ]);

            if ($response->successful()) {
                $candidates = $response->json('candidates');
                if (isset($candidates[0]['content']['parts'][0]['text'])) {
                    $text = $candidates[0]['content']['parts'][0]['text'];

                    $text = str_replace(['```json', '```', "\n", "\r"], '', $text);
                    $data = json_decode(trim($text), true);

                    if ($data && isset($data['amount'])) {
                        return response()->json($data);
                    }

                    return response()->json(['error' => 'AI membalas dengan format aneh: ' . $text], 500);
                }
            }

            // Cekap 3: Kalau Google nolak, tampilkan alasan penolakannya!
            $googleError = $response->json('error.message', 'Gagal koneksi ke Google API');
            return response()->json(['error' => 'Kata Google: ' . $googleError], 500);

        } catch (\Exception $e) {
            return response()->json(['error' => 'Koneksi Putus: ' . $e->getMessage()], 500);
        }
    }
}
