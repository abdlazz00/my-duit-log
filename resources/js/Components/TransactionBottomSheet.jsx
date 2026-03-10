import { useForm } from '@inertiajs/react';
import { v4 as uuidv4 } from 'uuid';
import { db } from '@/db';
import { useState, useRef } from 'react';
import axios from 'axios';

export default function TransactionBottomSheet({ isOpen, onClose, categories }) {
    // State untuk efek loading AI
    const [isScanning, setIsScanning] = useState(false);
    const fileInputRef = useRef(null);

    const { data, setData, post, processing, reset } = useForm({
        type: 'expense',
        amount: '',
        category_id: '',
        note: '',
    });

    if (!isOpen) return null;

    const filteredCategories = categories.filter(cat => cat.type === data.type);

    const handleAmountChange = (e) => {
        let rawValue = e.target.value.replace(/\D/g, '');
        if (rawValue) {
            rawValue = parseInt(rawValue, 10).toString();
        }
        setData('amount', rawValue);
    };

    const formatDisplayNumber = (value) => {
        if (!value) return '';
        return new Intl.NumberFormat('id-ID').format(value);
    };

    // --- FUNGSI KLIK TOMBOL KAMERA ---
    const handleScanClick = () => {
        if (!navigator.onLine) {
            window.dispatchEvent(new CustomEvent('show-toast', { detail: '⚠️ Fitur AI butuh internet (Online)!' }));
            return;
        }
        fileInputRef.current.click(); // Buka kamera/galeri HP
    };

    // --- FUNGSI KIRIM FOTO KE AI ---
    const handleFileChange = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        // Batasi ukuran maksimal 5MB biar prosesnya cepat
        if (file.size > 5 * 1024 * 1024) {
            window.dispatchEvent(new CustomEvent('show-toast', { detail: '⚠️ Ukuran foto maksimal 5MB!' }));
            return;
        }

        setIsScanning(true);
        const formData = new FormData();
        formData.append('receipt', file);

        try {
            // Kirim ke Backend Laravel yang udah kita buat tadi
            const response = await axios.post('/transactions/scan', formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });

            const aiData = response.data; // Contoh isi: { amount: 50000, category: "Makan", note: "KFC" }

            // 1. Coba cari ID kategori yang cocok dengan tebakan AI
            let matchedCategoryId = '';
            if (aiData.category) {
                const matchedCat = categories.find(c =>
                    c.type === 'expense' &&
                    c.name.toLowerCase().includes(aiData.category.toLowerCase())
                );
                if (matchedCat) matchedCategoryId = matchedCat.id;
            }

            // 2. Auto-Fill Form dengan data dari AI!
            setData({
                ...data,
                type: 'expense', // Struk belanja pasti pengeluaran
                amount: aiData.amount ? aiData.amount.toString() : data.amount,
                note: aiData.note || data.note,
                category_id: matchedCategoryId || data.category_id,
            });

            window.dispatchEvent(new CustomEvent('show-toast', { detail: '✨ Berhasil membaca struk!' }));
        } catch (error) {
            console.error("AI Scan Error:", error);
            const errMsg = error.response?.data?.error || '❌ Gagal membaca struk. Pastikan foto jelas dan terang.';
            window.dispatchEvent(new CustomEvent('show-toast', { detail: errMsg }));
        } finally {
            setIsScanning(false);
            e.target.value = ''; // Reset input file biar bisa jepret ulang kalau salah
        }
    };

    const submit = async (e) => {
        e.preventDefault();

        if (!data.amount || !data.category_id) {
            window.dispatchEvent(new CustomEvent('show-toast', { detail: '⚠️ Nominal dan Kategori wajib diisi!' }));
            return;
        }

        if (navigator.onLine) {
            post(route('transactions.store'), {
                onSuccess: () => {
                    reset();
                    onClose();
                },
            });
        } else {
            try {
                const newOfflineTrx = {
                    id: uuidv4(),
                    category_id: data.category_id,
                    type: data.type,
                    amount: parseInt(data.amount, 10),
                    note: data.note,
                    created_at: new Date().toISOString()
                };

                await db.offline_transactions.add(newOfflineTrx);

                window.dispatchEvent(new CustomEvent('show-toast', {
                    detail: '📡 Sedang Offline. Catatan disimpan di HP sementara!'
                }));

                reset();
                onClose();
            } catch (error) {
                console.error("Gagal simpan offline:", error);
                window.dispatchEvent(new CustomEvent('show-toast', { detail: '❌ Terjadi kesalahan saat menyimpan.' }));
            }
        }
    };

    return (
        <>
            <div className="fixed inset-0 bg-gray-900 bg-opacity-50 dark:bg-opacity-80 z-40 backdrop-blur-sm" onClick={onClose}></div>

            <div className="fixed bottom-0 left-1/2 transform -translate-x-1/2 w-full max-w-md bg-white dark:bg-gray-800 rounded-t-3xl z-50 flex flex-col max-h-[85dvh] shadow-[0_-10px_40px_rgba(0,0,0,0.1)] animate-[slideUp_0.3s_ease-out] transition-colors duration-300">

                <div className="w-full flex justify-center pt-3 pb-1" onClick={onClose} style={{ cursor: 'pointer' }}>
                    <div className="w-12 h-1.5 bg-gray-300 dark:bg-gray-600 rounded-full"></div>
                </div>

                <div className="p-6 overflow-y-auto no-scrollbar pb-10 flex-1">
                    <form onSubmit={submit}>
                        <div className="flex bg-gray-100 dark:bg-gray-700 p-1 rounded-2xl mb-4 transition-colors">
                            <button type="button" onClick={() => setData('type', 'expense')} className={`flex-1 py-3 text-sm font-bold rounded-xl transition-colors ${data.type === 'expense' ? 'bg-white dark:bg-gray-800 text-red-600 dark:text-red-400 shadow' : 'text-gray-400 dark:text-gray-400'}`}>Uang Keluar</button>
                            <button type="button" onClick={() => setData('type', 'income')} className={`flex-1 py-3 text-sm font-bold rounded-xl transition-colors ${data.type === 'income' ? 'bg-white dark:bg-gray-800 text-green-600 dark:text-green-400 shadow' : 'text-gray-400 dark:text-gray-400'}`}>Uang Masuk</button>
                        </div>

                        {/* --- TOMBOL SCAN STRUK AI --- */}
                        {data.type === 'expense' && (
                            <div className="mb-4 flex justify-center">
                                {/* capture="environment" akan otomatis membuka kamera belakang di HP */}
                                <input type="file" accept="image/*" capture="environment" ref={fileInputRef} className="hidden" onChange={handleFileChange} />
                                <button
                                    type="button"
                                    onClick={handleScanClick}
                                    disabled={isScanning || processing}
                                    className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold transition-all shadow-sm border-2 ${isScanning ? 'bg-blue-50 dark:bg-blue-900/30 text-blue-500 border-blue-200 dark:border-blue-800 animate-pulse' : 'bg-white dark:bg-gray-800 text-blue-600 dark:text-blue-400 border-blue-100 dark:border-blue-900/50 hover:bg-blue-50 dark:hover:bg-blue-900/30 active:scale-95'}`}
                                >
                                    {isScanning ? '⏳ AI Sedang Membaca...' : '📷 Scan Struk (Auto-Fill)'}
                                </button>
                            </div>
                        )}

                        <div className="mb-6 px-4">
                            <p className="text-gray-400 text-sm mb-2 font-medium text-center">Berapa jumlahnya?</p>
                            <div className="flex items-center justify-center border-b-2 border-gray-200 dark:border-gray-600 pb-2">
                                <span className="text-3xl font-bold text-gray-400 dark:text-gray-500 mr-3 shrink-0">Rp</span>
                                <input
                                    type="text"
                                    inputMode="numeric"
                                    value={formatDisplayNumber(data.amount)}
                                    onChange={handleAmountChange}
                                    placeholder="0"
                                    className="w-full text-4xl font-extrabold text-gray-900 dark:text-white bg-transparent border-none outline-none text-left placeholder-gray-300 dark:placeholder-gray-600 focus:ring-0 p-0"
                                />
                            </div>
                        </div>

                        <div className="mb-6">
                            <p className="text-sm font-bold text-gray-800 dark:text-gray-200 mb-3">Pilih Kategori</p>
                            <div className="grid grid-cols-4 gap-3">
                                {filteredCategories.map((cat) => (
                                    <div key={cat.id} onClick={() => setData('category_id', cat.id)} className={`flex flex-col items-center gap-1 cursor-pointer transition-opacity ${data.category_id === cat.id ? 'opacity-100 scale-105' : 'opacity-50'}`}>
                                        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl shadow-sm border-2 ${data.category_id === cat.id ? (data.type === 'expense' ? 'bg-red-50 dark:bg-red-900/30 border-red-500' : 'bg-green-50 dark:bg-green-900/30 border-green-500') : 'bg-gray-50 dark:bg-gray-700 border-transparent'}`}>
                                            {cat.icon}
                                        </div>
                                        <span className="text-[10px] font-bold text-gray-700 dark:text-gray-300 text-center truncate w-full px-1">{cat.name}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="mb-8">
                            <input type="text" value={data.note} onChange={(e) => setData('note', e.target.value)} placeholder="Catatan (opsional)..." className="w-full bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 text-gray-800 dark:text-white dark:placeholder-gray-400 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-blue-100 dark:focus:ring-blue-900 transition" />
                        </div>

                        <button type="submit" disabled={processing || isScanning} className={`w-full text-white font-bold text-lg py-4 rounded-2xl shadow-lg transition active:scale-95 flex justify-center items-center gap-2 ${data.type === 'expense' ? 'bg-red-500 hover:bg-red-600' : 'bg-green-500 hover:bg-green-600'} ${(processing || isScanning) && 'opacity-70'}`}>
                            {processing ? 'Menyimpan...' : 'Simpan Catatan'}
                        </button>
                    </form>
                </div>
            </div>

            <style dangerouslySetInnerHTML={{__html: `@keyframes slideUp { from { transform: translate(-50%, 100%); } to { transform: translate(-50%, 0); } }`}} />
        </>
    );
}
