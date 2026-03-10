import React, { useState, useEffect } from 'react';
import MobileLayout from '@/Layouts/MobileLayout';
import { Head, usePage, router, Link } from '@inertiajs/react';
import TransactionBottomSheet from '@/Components/TransactionBottomSheet';
import { db } from '@/db';

export default function Profile() {
    const { auth, categories } = usePage().props;
    const user = auth.user;

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isDarkMode, setIsDarkMode] = useState(false);
    const [isOnline, setIsOnline] = useState(navigator.onLine);
    const [pendingCount, setPendingCount] = useState(0);

    useEffect(() => {
        if (document.documentElement.classList.contains('dark')) setIsDarkMode(true);
    }, []);

    useEffect(() => {
        const checkStatus = async () => {
            setIsOnline(navigator.onLine);
            try {
                const count = await db.offline_transactions.count();
                setPendingCount(count);
            } catch (error) { console.error(error); }
        };
        checkStatus();
        window.addEventListener('online', checkStatus);
        window.addEventListener('offline', checkStatus);
        window.addEventListener('visibilitychange', checkStatus);
        return () => {
            window.removeEventListener('online', checkStatus);
            window.removeEventListener('offline', checkStatus);
            window.removeEventListener('visibilitychange', checkStatus);
        };
    }, []);

    const toggleDarkMode = () => {
        if (isDarkMode) {
            document.documentElement.classList.remove('dark');
            localStorage.setItem('theme', 'light');
            setIsDarkMode(false);
        } else {
            document.documentElement.classList.add('dark');
            localStorage.setItem('theme', 'dark');
            setIsDarkMode(true);
        }
    };

    const handleLogout = (e) => {
        e.preventDefault();
        router.post('/logout');
    };

    return (
        <MobileLayout onOpenModal={() => setIsModalOpen(true)}>
            <Head title="Profil" />

            <div className="p-6 space-y-6">
                <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">Akun Saya</h3>

                {/* --- KARTU PROFIL SEKARANG BISA DIKLIK --- */}
                <Link
                    href={route('profile.edit')}
                    className="block bg-white dark:bg-gray-800 p-6 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition-all active:scale-[0.98] relative overflow-hidden group"
                >


                    <div className="flex flex-col items-center gap-4">
                        {/* Foto Profil / Avatar */}
                        {user.avatar ? (
                            <img src={`/storage/${user.avatar}`} alt="Avatar" className="w-24 h-24 rounded-full object-cover border-4 border-blue-100 dark:border-blue-900 shadow-md" />
                        ) : (
                            <div className="w-24 h-24 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center text-blue-600 dark:text-blue-300 font-bold text-4xl border-4 border-gray-50 dark:border-gray-900 shadow-inner uppercase">
                                {user.name.charAt(0)}
                            </div>
                        )}

                        {/* Info Utama */}
                        <div className="text-center">
                            <h4 className="font-bold text-2xl text-gray-800 dark:text-white capitalize flex items-center justify-center gap-2">
                                {user.name}
                                {/* Umur Otomatis */}
                                {user.age && <span className="text-sm bg-gray-100 dark:bg-gray-700 text-gray-500 px-2 py-0.5 rounded-md font-medium">{user.age} thn</span>}
                            </h4>
                            <p className="text-sm text-gray-500 dark:text-gray-400">{user.email}</p>
                        </div>

                        {/* Badge Info Tambahan */}
                        <div className="flex flex-wrap justify-center gap-2 mt-1">
                            {user.phone && <span className="text-xs font-semibold bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 text-gray-600 dark:text-gray-300 px-3 py-1 rounded-full">📞 {user.phone}</span>}
                            {user.gender && <span className="text-xs font-semibold bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 text-gray-600 dark:text-gray-300 px-3 py-1 rounded-full">{user.gender === 'Laki-laki' ? '👨 Laki-laki' : '👩 Perempuan'}</span>}
                        </div>
                    </div>
                </Link>

                <div className="space-y-3">
                    {/* KOTAK STATUS SINKRONISASI */}
                    <div className="bg-white dark:bg-gray-800 p-4 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 flex items-center justify-between transition-colors">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-gray-50 dark:bg-gray-700 rounded-xl text-gray-600 dark:text-gray-300">☁️</div>
                            <span className="font-semibold text-gray-700 dark:text-gray-200">Status Sinkronisasi</span>
                        </div>
                        {isOnline ? (
                            pendingCount > 0 ? (
                                <span className="text-[10px] font-bold bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-400 px-3 py-1 rounded-full animate-pulse">Menyinkronkan...</span>
                            ) : (
                                <span className="text-[10px] font-bold bg-green-100 dark:bg-green-900/50 text-green-700 dark:text-green-400 px-3 py-1 rounded-full">Online (Aman)</span>
                            )
                        ) : (
                            <span className="text-[10px] font-bold bg-yellow-100 dark:bg-yellow-900/50 text-yellow-700 dark:text-yellow-400 px-3 py-1 rounded-full">Offline ({pendingCount} Tertunda)</span>
                        )}
                    </div>

                    <Link href="/categories" className="w-full bg-white dark:bg-gray-800 p-4 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 flex items-center justify-between hover:bg-gray-50 dark:hover:bg-gray-700 transition active:scale-95">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-gray-50 dark:bg-gray-700 rounded-xl text-gray-600 dark:text-gray-300">📁</div>
                            <span className="font-semibold text-gray-700 dark:text-gray-200">Atur Kategori</span>
                        </div>
                        <span className="text-gray-400">›</span>
                    </Link>

                    {/* TOGGLE DARK MODE */}
                    <button onClick={toggleDarkMode} className="w-full bg-white dark:bg-gray-800 p-4 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 flex items-center justify-between active:scale-95 transition-all">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-gray-50 dark:bg-gray-700 rounded-xl text-gray-600 dark:text-gray-300">{isDarkMode ? '🌙' : '☀️'}</div>
                            <span className="font-semibold text-gray-700 dark:text-gray-200">Mode Gelap</span>
                        </div>
                        <div className={`w-12 h-7 rounded-full relative transition-colors duration-300 ${isDarkMode ? 'bg-blue-500' : 'bg-gray-200 dark:bg-gray-600'}`}>
                            <div className={`w-5 h-5 bg-white rounded-full absolute top-1 transition-transform duration-300 ${isDarkMode ? 'translate-x-6' : 'translate-x-1'}`}></div>
                        </div>
                    </button>
                </div>

                <button onClick={handleLogout} className="w-full mt-6 py-4 rounded-2xl font-bold text-red-500 dark:text-red-400 bg-red-50 dark:bg-red-500/10 hover:bg-red-100 dark:hover:bg-red-500/20 transition active:scale-95 border border-red-100 dark:border-red-900/50">
                    Keluar Aplikasi
                </button>
            </div>

            <TransactionBottomSheet isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} categories={categories || []} />
        </MobileLayout>
    );
}
