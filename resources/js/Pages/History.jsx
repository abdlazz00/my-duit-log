import React, { useState } from 'react';
import MobileLayout from '@/Layouts/MobileLayout';
import { Head, usePage, router } from '@inertiajs/react';
import TransactionBottomSheet from '@/Components/TransactionBottomSheet';

const formatRupiah = (angka) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(angka || 0);
const MONTH_NAMES = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];

export default function History() {
    const { transactions, currentMonth, currentYear, categories } = usePage().props;

    // State untuk Bottom Sheet Transaksi
    const [isModalOpen, setIsModalOpen] = useState(false);

    // --- STATE UNTUK CUSTOM DELETE POPUP ---
    const [deleteModalOpen, setDeleteModalOpen] = useState(false);
    const [trxToDelete, setTrxToDelete] = useState(null);

    const groupedTransactions = transactions.reduce((acc, trx) => {
        const dateKey = new Date(trx.transaction_date).toISOString().split('T')[0];
        if (!acc[dateKey]) acc[dateKey] = [];
        acc[dateKey].push(trx);
        return acc;
    }, {});

    const changeMonth = (offset) => {
        let m = currentMonth + offset; let y = currentYear;
        if (m < 1) { m = 12; y -= 1; } else if (m > 12) { m = 1; y += 1; }
        router.get('/history', { month: m, year: y }, { preserveState: true });
    };

    // --- FUNGSI TRIGGER POPUP HAPUS ---
    const confirmDelete = (id) => {
        setTrxToDelete(id);
        setDeleteModalOpen(true);
    };

    // --- FUNGSI EKSEKUSI HAPUS ---
    const executeDelete = () => {
        if (trxToDelete) {
            router.delete(route('transactions.destroy', trxToDelete), {
                preserveScroll: true,
                onSuccess: () => {
                    setDeleteModalOpen(false);
                    setTrxToDelete(null);
                }
            });
        }
    };

    return (
        <MobileLayout onOpenModal={() => setIsModalOpen(true)}>
            <Head title="Riwayat" />

            <div className="p-6 space-y-4">
                <h3 className="text-2xl font-bold text-gray-800 dark:text-white">Riwayat Catatan</h3>

                {/* Navigasi Bulan */}
                <div className="bg-white dark:bg-gray-800 rounded-xl p-2 shadow-sm flex items-center justify-between mb-6 border border-transparent dark:border-gray-700 transition-colors">
                    <button onClick={() => changeMonth(-1)} className="w-10 h-10 flex items-center justify-center text-gray-400 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg transition"><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path></svg></button>
                    <div className="flex-1 py-2 text-center text-sm font-bold text-gray-800 dark:text-gray-100">{MONTH_NAMES[currentMonth - 1]} {currentYear}</div>
                    <button onClick={() => changeMonth(1)} className="w-10 h-10 flex items-center justify-center text-gray-400 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg transition"><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg></button>
                </div>

                {/* Daftar Transaksi */}
                {Object.keys(groupedTransactions).length === 0 ? (
                    <div className="text-center text-gray-400 dark:text-gray-500 text-sm py-10">Tidak ada catatan di bulan ini.</div>
                ) : (
                    Object.keys(groupedTransactions).map((dateStr) => (
                        <div key={dateStr} className="mb-6">
                            <p className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider mb-3">
                                {new Date(dateStr).toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long' })}
                            </p>
                            <div className="space-y-3">
                                {groupedTransactions[dateStr].map(trx => (
                                    <div key={trx.id} className="bg-white dark:bg-gray-800 p-4 rounded-2xl shadow-sm flex items-center justify-between border border-transparent dark:border-gray-700 transition-colors group">

                                        <div className="flex items-center gap-4 truncate">
                                            <div className={`w-12 h-12 rounded-full flex shrink-0 items-center justify-center text-2xl ${trx.type === 'expense' ? 'bg-red-100 dark:bg-red-900/30' : 'bg-green-100 dark:bg-green-900/30'}`}>{trx.category?.icon || '💸'}</div>
                                            <div className="truncate">
                                                <h5 className="font-bold text-gray-800 dark:text-gray-100 truncate">{trx.category?.name || 'Lainnya'}</h5>
                                                <p className="text-xs text-gray-500 dark:text-gray-400 truncate">{new Date(trx.transaction_date).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })}{trx.note && ` • ${trx.note}`}</p>
                                            </div>
                                        </div>

                                        <div className="flex flex-col items-end gap-1 shrink-0">
                                            <p className={`font-bold ${trx.type === 'expense' ? 'text-red-500 dark:text-red-400' : 'text-green-500 dark:text-green-400'}`}>{trx.type === 'expense' ? '- ' : '+ '}{formatRupiah(trx.amount)}</p>

                                            {/* TOMBOL HAPUS MENGARAH KE CUSTOM POPUP */}
                                            <button
                                                onClick={() => confirmDelete(trx.id)}
                                                className="text-[10px] font-bold text-gray-400 hover:text-red-500 transition-colors"
                                            >
                                                Hapus
                                            </button>
                                        </div>

                                    </div>
                                ))}
                            </div>
                        </div>
                    ))
                )}
                <div className="text-center py-6 text-gray-400 dark:text-gray-600 text-xs">-- Akhir dari catatan bulan ini --</div>
            </div>

            {/* --- CUSTOM POPUP KONFIRMASI HAPUS --- */}
            {deleteModalOpen && (
                <div className="fixed inset-0 z-[60] flex items-center justify-center px-6">
                    {/* Layer Latar Belakang (Blur & Gelap) */}
                    <div
                        className="absolute inset-0 bg-gray-900 bg-opacity-40 dark:bg-opacity-70 backdrop-blur-sm transition-opacity"
                        onClick={() => setDeleteModalOpen(false)}
                    ></div>

                    {/* Kotak Modal Utama */}
                    <div className="bg-white dark:bg-gray-800 rounded-3xl p-6 w-full max-w-sm relative z-10 shadow-2xl animate-[pop_0.2s_ease-out]">
                        <div className="w-16 h-16 bg-red-50 dark:bg-red-900/30 rounded-full flex items-center justify-center text-3xl mb-4 mx-auto border-4 border-red-100 dark:border-red-900/50">
                            🗑️
                        </div>
                        <h4 className="text-xl font-bold text-center text-gray-900 dark:text-white mb-2">Hapus Catatan?</h4>
                        <p className="text-center text-gray-500 dark:text-gray-400 text-sm mb-6 leading-relaxed">
                            Yakin ingin menghapus catatan ini? Saldo kamu akan disesuaikan kembali secara otomatis.
                        </p>

                        <div className="flex gap-3">
                            <button
                                onClick={() => setDeleteModalOpen(false)}
                                className="flex-1 py-3.5 rounded-2xl font-bold text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition active:scale-95 text-sm"
                            >
                                Batal
                            </button>
                            <button
                                onClick={executeDelete}
                                className="flex-1 py-3.5 rounded-2xl font-bold text-white bg-red-500 hover:bg-red-600 transition active:scale-95 shadow-lg shadow-red-500/30 text-sm"
                            >
                                Ya, Hapus
                            </button>
                        </div>
                    </div>
                </div>
            )}

            <style dangerouslySetInnerHTML={{__html: `@keyframes pop { 0% { transform: scale(0.9); opacity: 0; } 100% { transform: scale(1); opacity: 1; } }`}} />

            <TransactionBottomSheet isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} categories={categories || []} />
        </MobileLayout>
    );
}
