import React, { useState } from 'react';
import MobileLayout from '@/Layouts/MobileLayout';
import { Head, usePage, router } from '@inertiajs/react';
import TransactionBottomSheet from '@/Components/TransactionBottomSheet';

const formatRupiah = (angka) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(angka || 0);
const MONTH_NAMES = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];

export default function History() {
    const { transactions, currentMonth, currentYear, categories } = usePage().props;
    const [isModalOpen, setIsModalOpen] = useState(false);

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

    return (
        <MobileLayout onOpenModal={() => setIsModalOpen(true)}>
            <Head title="Riwayat" />
            <div className="p-6 space-y-4">
                <h3 className="text-2xl font-bold text-gray-800 dark:text-white">Riwayat Catatan</h3>

                <div className="bg-white dark:bg-gray-800 rounded-xl p-2 shadow-sm flex items-center justify-between mb-6 border border-transparent dark:border-gray-700 transition-colors">
                    <button onClick={() => changeMonth(-1)} className="w-10 h-10 flex items-center justify-center text-gray-400 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg transition"><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path></svg></button>
                    <div className="flex-1 py-2 text-center text-sm font-bold text-gray-800 dark:text-gray-100">{MONTH_NAMES[currentMonth - 1]} {currentYear}</div>
                    <button onClick={() => changeMonth(1)} className="w-10 h-10 flex items-center justify-center text-gray-400 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg transition"><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg></button>
                </div>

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
                                    <div key={trx.id} className="bg-white dark:bg-gray-800 p-4 rounded-2xl shadow-sm flex items-center justify-between border border-transparent dark:border-gray-700 transition-colors">
                                        <div className="flex items-center gap-4">
                                            <div className={`w-12 h-12 rounded-full flex items-center justify-center text-2xl ${trx.type === 'expense' ? 'bg-red-100 dark:bg-red-900/30' : 'bg-green-100 dark:bg-green-900/30'}`}>{trx.category?.icon || '💸'}</div>
                                            <div>
                                                <h5 className="font-bold text-gray-800 dark:text-gray-100">{trx.category?.name || 'Lainnya'}</h5>
                                                <p className="text-xs text-gray-500 dark:text-gray-400">{new Date(trx.transaction_date).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })}{trx.note && ` • ${trx.note}`}</p>
                                            </div>
                                        </div>
                                        <p className={`font-bold ${trx.type === 'expense' ? 'text-red-500 dark:text-red-400' : 'text-green-500 dark:text-green-400'}`}>{trx.type === 'expense' ? '- ' : '+ '}{formatRupiah(trx.amount)}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))
                )}
                <div className="text-center py-6 text-gray-400 dark:text-gray-600 text-xs">-- Akhir dari catatan bulan ini --</div>
            </div>
            <TransactionBottomSheet isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} categories={categories || []} />
        </MobileLayout>
    );
}
