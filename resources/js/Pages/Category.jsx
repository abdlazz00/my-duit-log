import React, { useState } from 'react';
import MobileLayout from '@/Layouts/MobileLayout';
import { Head, usePage, useForm, router } from '@inertiajs/react';
import TransactionBottomSheet from '@/Components/TransactionBottomSheet';

export default function Category() {
    const { categories, auth } = usePage().props;
    const [isModalOpen, setIsModalOpen] = useState(false);

    const { data, setData, post, processing, reset, errors } = useForm({
        name: '', icon: '📝', type: 'expense',
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('categories.store'), { onSuccess: () => reset() });
    };

    const handleDelete = (id) => {
        if (confirm('Yakin ingin menghapus kategori ini?')) router.delete(route('categories.destroy', id));
    };

    return (
        <MobileLayout onOpenModal={() => setIsModalOpen(true)}>
            <Head title="Atur Kategori" />
            <div className="p-6 space-y-6">
                <div className="flex items-center gap-3 mb-6">
                    <button onClick={() => window.history.back()} className="w-10 h-10 bg-white dark:bg-gray-800 rounded-xl shadow-sm flex items-center justify-center text-gray-600 dark:text-gray-300 border border-transparent dark:border-gray-700 active:scale-95 transition-colors">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path></svg>
                    </button>
                    <h3 className="text-2xl font-bold text-gray-800 dark:text-white">Atur Kategori</h3>
                </div>

                <div className="bg-white dark:bg-gray-800 p-5 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700 transition-colors">
                    <h4 className="font-bold text-gray-800 dark:text-gray-200 mb-3 text-sm">Tambah Kategori Baru</h4>
                    <form onSubmit={submit} className="space-y-3">
                        <div className="flex bg-gray-100 dark:bg-gray-700 p-1 rounded-xl transition-colors">
                            <button type="button" onClick={() => setData('type', 'expense')} className={`flex-1 py-2 text-xs font-bold rounded-lg transition-colors ${data.type === 'expense' ? 'bg-white dark:bg-gray-600 text-red-600 dark:text-red-400 shadow' : 'text-gray-400 dark:text-gray-400'}`}>Pengeluaran</button>
                            <button type="button" onClick={() => setData('type', 'income')} className={`flex-1 py-2 text-xs font-bold rounded-lg transition-colors ${data.type === 'income' ? 'bg-white dark:bg-gray-600 text-green-600 dark:text-green-400 shadow' : 'text-gray-400 dark:text-gray-400'}`}>Pemasukan</button>
                        </div>

                        <div className="flex gap-2">
                            <div className="w-1/4">
                                <input type="text" value={data.icon} onChange={(e) => setData('icon', e.target.value)} placeholder="Emoji" maxLength="2" className="w-full bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 text-center text-xl rounded-xl px-2 py-3 outline-none focus:ring-2 focus:ring-blue-100 dark:focus:ring-blue-900 transition-colors" required title="Emoji" />
                            </div>
                            <div className="w-3/4">
                                <input type="text" value={data.name} onChange={(e) => setData('name', e.target.value)} placeholder="Nama Kategori..." className="w-full bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 text-sm text-gray-800 dark:text-white rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-100 dark:focus:ring-blue-900 transition-colors" required />
                            </div>
                        </div>
                        {errors.name && <p className="text-red-500 text-xs">{errors.name}</p>}
                        <button type="submit" disabled={processing} className="w-full bg-blue-600 text-white font-bold text-sm py-3 rounded-xl shadow-md hover:bg-blue-700 transition active:scale-95">
                            {processing ? 'Menyimpan...' : 'Simpan Kategori'}
                        </button>
                    </form>
                </div>

                <div>
                    <h4 className="font-bold text-gray-800 dark:text-gray-200 text-sm mb-3">Daftar Kategori Anda</h4>
                    <div className="grid grid-cols-2 gap-3">
                        {categories.map((cat) => (
                            <div key={cat.id} className="bg-white dark:bg-gray-800 p-3 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 flex items-center justify-between transition-colors">
                                <div className="flex items-center gap-2 overflow-hidden">
                                    <span className={`w-8 h-8 rounded-full flex items-center justify-center text-sm ${cat.type === 'expense' ? 'bg-red-50 dark:bg-red-900/30' : 'bg-green-50 dark:bg-green-900/30'}`}>{cat.icon}</span>
                                    <span className="text-xs font-bold text-gray-700 dark:text-gray-300 truncate">{cat.name}</span>
                                </div>
                                {cat.user_id === auth.user.id && (
                                    <button onClick={() => handleDelete(cat.id)} className="text-red-400 dark:text-red-500 hover:text-red-600 dark:hover:text-red-400 p-1">
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                                    </button>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
            <TransactionBottomSheet isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} categories={categories || []} />
        </MobileLayout>
    );
}
