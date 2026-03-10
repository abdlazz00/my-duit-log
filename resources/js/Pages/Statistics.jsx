import React, { useState } from 'react';
import MobileLayout from '@/Layouts/MobileLayout';
import { Head, usePage, router } from '@inertiajs/react';
import TransactionBottomSheet from '@/Components/TransactionBottomSheet';

const formatRupiah = (angka) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(angka || 0);
const MONTH_NAMES = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];

export default function Statistics() {
    const { currentMonth, currentYear, income, expense, expenseByCategory, categories } = usePage().props;
    const [isModalOpen, setIsModalOpen] = useState(false);

    const changeMonth = (offset) => {
        let m = currentMonth + offset; let y = currentYear;
        if (m < 1) { m = 12; y -= 1; } else if (m > 12) { m = 1; y += 1; }
        router.get('/statistics', { month: m, year: y }, { preserveState: true });
    };

    return (
        <MobileLayout onOpenModal={() => setIsModalOpen(true)}>
            <Head title="Statistik" />
            <div className="p-6 space-y-6">
                <h3 className="text-2xl font-bold text-gray-800 dark:text-white">Statistik Bulanan</h3>

                <div className="bg-white dark:bg-gray-800 rounded-xl p-2 shadow-sm flex items-center justify-between border border-transparent dark:border-gray-700 transition-colors">
                    <button onClick={() => changeMonth(-1)} className="w-10 h-10 flex items-center justify-center text-gray-400 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg transition"><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path></svg></button>
                    <div className="flex-1 py-2 text-center text-sm font-bold text-gray-800 dark:text-gray-100">{MONTH_NAMES[currentMonth - 1]} {currentYear}</div>
                    <button onClick={() => changeMonth(1)} className="w-10 h-10 flex items-center justify-center text-gray-400 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg transition"><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg></button>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white dark:bg-gray-800 p-4 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 transition-colors">
                        <p className="text-xs font-bold text-gray-400 dark:text-gray-400 mb-1">Pemasukan</p>
                        <p className="text-lg font-bold text-green-500 dark:text-green-400">{formatRupiah(income)}</p>
                    </div>
                    <div className="bg-white dark:bg-gray-800 p-4 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 transition-colors">
                        <p className="text-xs font-bold text-gray-400 dark:text-gray-400 mb-1">Pengeluaran</p>
                        <p className="text-lg font-bold text-red-500 dark:text-red-400">{formatRupiah(expense)}</p>
                    </div>
                </div>

                <div>
                    <h4 className="font-bold text-gray-800 dark:text-gray-200 text-lg mb-4">Rincian Pengeluaran</h4>
                    <div className="bg-white dark:bg-gray-800 p-5 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700 space-y-5 transition-colors">
                        {expenseByCategory.length === 0 ? (
                            <p className="text-center text-gray-400 dark:text-gray-500 text-sm py-4">Belum ada pengeluaran bulan ini.</p>
                        ) : (
                            expenseByCategory.map((item, index) => (
                                <div key={index} className="space-y-2">
                                    <div className="flex justify-between items-center text-sm">
                                        <div className="flex items-center gap-2 font-bold text-gray-700 dark:text-gray-300">
                                            <span>{item.icon}</span><span>{item.category_name}</span>
                                        </div>
                                        <div className="text-right">
                                            <span className="font-bold text-gray-900 dark:text-white">{formatRupiah(item.total)}</span>
                                            <span className="text-xs text-gray-400 dark:text-gray-500 ml-2">({item.percentage}%)</span>
                                        </div>
                                    </div>
                                    <div className="w-full bg-gray-100 dark:bg-gray-700 rounded-full h-2.5 overflow-hidden">
                                        <div className="bg-red-500 dark:bg-red-400 h-2.5 rounded-full transition-all duration-1000 ease-out" style={{ width: `${item.percentage}%` }}></div>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </div>
            <TransactionBottomSheet isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} categories={categories || []} />
        </MobileLayout>
    );
}
