import React, { useState } from 'react';
import MobileLayout from '@/Layouts/MobileLayout';
import { Head, usePage } from '@inertiajs/react';
import TransactionBottomSheet from '@/Components/TransactionBottomSheet';

const formatRupiah = (angka) => {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(angka || 0);
};

export default function Dashboard() {
    const { transactions, balance, monthlyIncome, monthlyExpense, categories } = usePage().props;
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <MobileLayout onOpenModal={() => setIsModalOpen(true)}>
            <Head title="Beranda" />
            <div className="p-6 space-y-6">

                {/* Saldo Card */}
                <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl p-6 text-white shadow-lg relative overflow-hidden">
                    <div className="absolute -right-6 -top-6 w-24 h-24 bg-white opacity-10 rounded-full"></div>
                    <div className="absolute right-12 -bottom-12 w-32 h-32 bg-white opacity-5 rounded-full"></div>
                    <p className="text-sm font-medium text-gray-300 mb-1">Sisa Uang Saat Ini</p>
                    <h3 className="text-4xl font-bold tracking-tight mb-6">{formatRupiah(balance)}</h3>
                    <div className="flex justify-between items-center pt-4 border-t border-gray-700">
                        <div>
                            <p className="text-xs text-gray-400">Pemasukan Bulan Ini</p>
                            <p className="text-sm font-semibold text-green-400 mt-1">↓ {formatRupiah(monthlyIncome)}</p>
                        </div>
                        <div className="text-right">
                            <p className="text-xs text-gray-400">Pengeluaran Bulan Ini</p>
                            <p className="text-sm font-semibold text-red-400 mt-1">↑ {formatRupiah(monthlyExpense)}</p>
                        </div>
                    </div>
                </div>

                {/* Transaksi Terakhir */}
                <div>
                    <div className="flex justify-between items-center mb-4">
                        <h4 className="font-bold text-gray-800 dark:text-white text-lg">Transaksi Terakhir</h4>
                    </div>
                    <div className="space-y-3">
                        {!transactions || transactions.length === 0 ? (
                            <div className="text-center text-gray-400 dark:text-gray-500 text-sm py-8 bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-dashed border-gray-200 dark:border-gray-700 transition-colors">
                                <span className="text-3xl block mb-2">📝</span>
                                Belum ada catatan transaksi.<br/>Yuk mulai catat duitmu!
                            </div>
                        ) : (
                            transactions.map((trx) => (
                                <div key={trx.id} className="bg-white dark:bg-gray-800 p-4 rounded-2xl shadow-sm flex items-center justify-between border border-transparent dark:border-gray-700 transition-colors">
                                    <div className="flex items-center gap-4">
                                        <div className={`w-12 h-12 rounded-full flex items-center justify-center text-2xl ${trx.type === 'expense' ? 'bg-red-100 dark:bg-red-900/30' : 'bg-green-100 dark:bg-green-900/30'}`}>
                                            {trx.category?.icon || '💸'}
                                        </div>
                                        <div>
                                            <h5 className="font-bold text-gray-800 dark:text-gray-100">{trx.category?.name || 'Lainnya'}</h5>
                                            <p className="text-xs text-gray-500 dark:text-gray-400">
                                                {new Date(trx.transaction_date).toLocaleDateString('id-ID', { day: 'numeric', month: 'short' })}
                                                {trx.note && ` • ${trx.note}`}
                                            </p>
                                        </div>
                                    </div>
                                    <p className={`font-bold ${trx.type === 'expense' ? 'text-red-500 dark:text-red-400' : 'text-green-500 dark:text-green-400'}`}>
                                        {trx.type === 'expense' ? '- ' : '+ '}
                                        {formatRupiah(trx.amount)}
                                    </p>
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
