import { Link, usePage, router } from '@inertiajs/react';
import { useState, useEffect } from 'react';
import axios from 'axios';
import { db } from '@/db';

export default function MobileLayout({ children, onOpenModal }) {
    const { url } = usePage();
    const { flash } = usePage().props;
    const [showToast, setShowToast] = useState(false);
    const [toastMessage, setToastMessage] = useState('');

    useEffect(() => {
        if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }, []);

    useEffect(() => {
        if (flash?.success) {
            setToastMessage(flash.success);
            setShowToast(true);
            const timer = setTimeout(() => setShowToast(false), 3000);
            return () => clearTimeout(timer);
        }
    }, [flash]);

    useEffect(() => {
        const handleCustomToast = (e) => {
            setToastMessage(e.detail);
            setShowToast(true);
            const timer = setTimeout(() => setShowToast(false), 4000);
            return () => clearTimeout(timer);
        };
        window.addEventListener('show-toast', handleCustomToast);
        return () => window.removeEventListener('show-toast', handleCustomToast);
    }, []);

    useEffect(() => {
        const syncOfflineData = async () => {
            try {
                const offlineTransactions = await db.offline_transactions.toArray();
                if (offlineTransactions.length > 0) {
                    const response = await axios.post('/transactions/sync', { transactions: offlineTransactions });
                    if (response.status === 200) {
                        await db.offline_transactions.clear();
                        setToastMessage(`☁️ Berhasil sinkronisasi ${offlineTransactions.length} catatan tertunda!`);
                        setShowToast(true);
                        setTimeout(() => setShowToast(false), 4000);
                        router.reload();
                    }
                }
            } catch (error) {
                console.error("Gagal melakukan sinkronisasi otomatis:", error);
            }
        };

        window.addEventListener('online', syncOfflineData);
        if (navigator.onLine) syncOfflineData();
        return () => window.removeEventListener('online', syncOfflineData);
    }, []);

    return (
        // PERUBAHAN DI SINI: h-screen diubah jadi h-[100dvh]
        <div className="flex justify-center h-[100dvh] bg-gray-200 dark:bg-black overflow-hidden text-gray-800 dark:text-gray-100 font-sans relative">

            <div className={`absolute top-5 left-1/2 transform -translate-x-1/2 bg-green-500 text-white px-6 py-3 rounded-full shadow-lg font-bold text-sm transition-all duration-300 z-50 flex items-center gap-2 ${showToast ? 'translate-y-0 opacity-100' : '-translate-y-20 opacity-0'}`}>
                <span>{toastMessage}</span>
            </div>

            <div className="w-full max-w-md bg-gray-50 dark:bg-gray-900 h-full flex flex-col relative shadow-2xl overflow-hidden z-10 transition-colors duration-300">

                <header className="bg-white dark:bg-gray-800 px-6 py-5 rounded-b-3xl shadow-sm z-10 flex justify-between items-center transition-colors duration-300">
                    <div>
                        <h1 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">inilah</h1>
                        <h2 className="text-xl font-bold text-gray-900 dark:text-white leading-none">my duit log 💸</h2>
                    </div>
                    <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center text-blue-600 dark:text-blue-300 font-bold border-2 border-white dark:border-gray-800 shadow-sm">
                        A
                    </div>
                </header>

                <main className="flex-1 overflow-y-auto pb-24 relative no-scrollbar">
                    {children}
                </main>

                <nav className="absolute bottom-0 w-full bg-white dark:bg-gray-800 border-t border-gray-100 dark:border-gray-700 px-6 py-2 flex justify-between items-center z-20 pb-safe transition-colors duration-300">
                    <Link href="/dashboard" className={`flex flex-col items-center p-2 ${url === '/dashboard' || url === '/' ? 'text-blue-600 dark:text-blue-400' : 'text-gray-400 dark:text-gray-500'}`}>
                        <svg className="w-6 h-6 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path></svg>
                        <span className="text-[10px] font-bold">Beranda</span>
                    </Link>

                    <Link href="/history" className={`flex flex-col items-center p-2 ${url.startsWith('/history') ? 'text-blue-600 dark:text-blue-400' : 'text-gray-400 dark:text-gray-500'}`}>
                        <svg className="w-6 h-6 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
                        <span className="text-[10px] font-bold">Riwayat</span>
                    </Link>

                    <div className="w-14"></div>

                    <Link href="/statistics" className={`flex flex-col items-center p-2 ${url.startsWith('/statistics') ? 'text-blue-600 dark:text-blue-400' : 'text-gray-400 dark:text-gray-500'}`}>
                        <svg className="w-6 h-6 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z"></path></svg>
                        <span className="text-[10px] font-bold">Statistik</span>
                    </Link>

                    <Link href="/profile" className={`flex flex-col items-center p-2 ${url.startsWith('/profile') ? 'text-blue-600 dark:text-blue-400' : 'text-gray-400 dark:text-gray-500'}`}>
                        <svg className="w-6 h-6 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>
                        <span className="text-[10px] font-bold">Profil</span>
                    </Link>
                </nav>

                <button
                    onClick={onOpenModal}
                    className="absolute bottom-5 left-1/2 transform -translate-x-1/2 w-16 h-16 bg-gradient-to-tr from-blue-600 to-blue-500 text-white rounded-full flex items-center justify-center text-3xl shadow-xl border-4 border-gray-50 dark:border-gray-900 z-30 hover:scale-105 transition-transform active:scale-95"
                >
                    +
                </button>
            </div>
        </div>
    );
}
