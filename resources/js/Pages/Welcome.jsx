import { useEffect } from 'react';
import { Head, Link } from '@inertiajs/react';

export default function Welcome({ auth }) {

    // --- CEK DARK MODE SAAT LOAD ---
    useEffect(() => {
        if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }, []);

    return (
        <div className="flex justify-center min-h-screen bg-gray-200 dark:bg-black font-sans text-gray-800 dark:text-gray-100 relative overflow-hidden">
            <Head title="Selamat Datang" />

            {/* Mobile App Container */}
            <div className="w-full max-w-md bg-white dark:bg-gray-900 h-full min-h-screen flex flex-col relative shadow-2xl z-10 transition-colors duration-300">

                {/* --- HERO SECTION --- */}
                <div className="pt-24 pb-12 px-8 flex flex-col items-center justify-center bg-gray-50 dark:bg-gray-800 rounded-b-[3rem] shadow-sm transition-colors">
                    <div className="w-24 h-24 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center text-5xl mb-6 shadow-inner border-4 border-white dark:border-gray-700 animate-bounce">
                        💸
                    </div>
                    <h1 className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest mb-1">inilah</h1>
                    <h2 className="text-4xl font-extrabold text-gray-900 dark:text-white leading-none tracking-tight text-center">my duit log</h2>
                    <p className="mt-4 text-sm text-gray-500 dark:text-gray-400 text-center leading-relaxed">
                        Aplikasi pencatat keuangan pintar, cepat, dan bisa dipakai walaupun tanpa kuota internet!
                    </p>
                </div>

                {/* --- FITUR SINGKAT --- */}
                <div className="flex-1 px-8 pt-10 pb-6 flex flex-col justify-center gap-4">
                    <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-2xl flex items-center gap-4 border border-blue-100 dark:border-blue-900/50">
                        <div className="text-3xl">⚡</div>
                        <div>
                            <h3 className="font-bold text-gray-800 dark:text-white text-sm">Catat Super Cepat</h3>
                            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Hanya butuh 3 detik untuk mencatat pengeluaranmu.</p>
                        </div>
                    </div>
                    <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-2xl flex items-center gap-4 border border-green-100 dark:border-green-900/50">
                        <div className="text-3xl">☁️</div>
                        <div>
                            <h3 className="font-bold text-gray-800 dark:text-white text-sm">PWA Offline First</h3>
                            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Lagi di gunung? Nggak ada sinyal? Tetap bisa nyatat!</p>
                        </div>
                    </div>
                </div>

                {/* --- ACTION BUTTONS --- */}
                <div className="px-8 pb-10 space-y-4">
                    {auth.user ? (
                        // Jika sudah login, tampilkan tombol ke Dashboard
                        <Link
                            href={route('dashboard')}
                            className="w-full bg-gradient-to-tr from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 text-white font-bold text-lg py-4 rounded-2xl shadow-xl transition-all active:scale-95 flex justify-center items-center"
                        >
                            Masuk ke Dashboard
                        </Link>
                    ) : (
                        // Jika belum login, tampilkan Login & Register
                        <>
                            <Link
                                href={route('login')}
                                className="w-full bg-gradient-to-tr from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 text-white font-bold text-lg py-4 rounded-2xl shadow-xl transition-all active:scale-95 flex justify-center items-center"
                            >
                                Masuk Aplikasi
                            </Link>
                            <Link
                                href={route('register')}
                                className="w-full bg-white dark:bg-gray-800 border-2 border-gray-100 dark:border-gray-700 text-gray-800 dark:text-white font-bold text-lg py-4 rounded-2xl shadow-sm hover:bg-gray-50 dark:hover:bg-gray-700 transition-all active:scale-95 flex justify-center items-center"
                            >
                                Daftar Akun Baru
                            </Link>
                        </>
                    )}
                </div>

            </div>
        </div>
    );
}
