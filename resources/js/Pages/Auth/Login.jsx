import { useEffect } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';

export default function Login({ status, canResetPassword }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    // --- CEK DARK MODE SAAT LOAD ---
    useEffect(() => {
        if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }, []);

    useEffect(() => {
        return () => {
            reset('password');
        };
    }, []);

    const submit = (e) => {
        e.preventDefault();
        post(route('login'));
    };

    return (
        // Full Viewport Wrapper (Cocokkan dengan bg MobileLayout)
        <div className="flex justify-center min-h-screen bg-gray-200 dark:bg-black font-sans text-gray-800 dark:text-gray-100 relative overflow-hidden transition-colors duration-300">

            <Head title="Log in" />

            {/* Mobile App Viewport Container */}
            <div className="w-full max-w-md bg-gray-50 dark:bg-gray-950 min-h-screen flex flex-col relative shadow-2xl z-10 transition-colors duration-300 overflow-hidden">

                {/* --- HEADER (STATIS DI ATAS, Cocokkan style dengan header app) --- */}
                <header className="bg-white dark:bg-gray-800 px-6 py-5 rounded-b-3xl shadow-sm z-10 flex justify-between items-center transition-colors duration-300 border-b border-gray-100 dark:border-gray-700">
                    <div>
                        <h1 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">inilah</h1>
                        <h2 className="text-xl font-bold text-gray-900 dark:text-white leading-none">my duit log 💸</h2>
                    </div>
                    {/* Placeholder Logo / Emoji di header */}
                    <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center text-blue-600 dark:text-blue-300 font-bold border-2 border-white dark:border-gray-800 shadow-sm transition-colors duration-300">
                        💸
                    </div>
                </header>

                {/* --- AREA TENGAH (Penyambung Visual) --- */}
                <main className="flex-1 flex flex-col items-center justify-center bg-gray-50 dark:bg-gray-950 p-8 transition-colors">
                    <div className="w-32 h-32 bg-blue-100/30 dark:bg-blue-900/30 rounded-full flex items-center justify-center text-6xl mb-4 shadow-inner border-4 border-white dark:border-gray-700 transition-colors duration-300">
                        💸
                    </div>
                    <p className="mt-4 text-center text-lg text-gray-500 dark:text-gray-400 max-w-xs transition-colors">Silakan masuk untuk melanjutkan pencatatanmu.</p>
                </main>

                {/* --- FORM SHEET (Melayang di Bawah, Mirip Bottom Sheet Input) --- */}
                {/* Menambahkan animasi slideUp agar terasa dinamis */}
                <div className="fixed bottom-0 left-1/2 transform -translate-x-1/2 w-full max-w-md bg-white dark:bg-gray-800 rounded-t-[2.5rem] z-20 flex flex-col max-h-[75dvh] shadow-[0_-10px_40px_rgba(0,0,0,0.1)] transition-colors duration-300 animate-[slideUp_0.4s_ease-out]">

                    {/* Visual Handle Bar */}
                    <div className="w-full flex justify-center pt-3 pb-2" style={{ cursor: 'default' }}>
                        <div className="w-12 h-1.5 bg-gray-300 dark:bg-gray-600 rounded-full transition-colors"></div>
                    </div>

                    {/* Konten Sheet (Scrollable jika layar HP kecil) */}
                    <div className="p-8 overflow-y-auto no-scrollbar pb-10 transition-colors">
                        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Masuk</h3>

                        {status && <div className="mb-4 font-medium text-sm text-green-600 dark:text-green-400 p-4 bg-green-50 dark:bg-green-900/30 rounded-xl transition-colors">{status}</div>}

                        <form onSubmit={submit} className="space-y-6">

                            {/* Input Email */}
                            <div>
                                <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2 pl-1 transition-colors">Email</label>
                                <input
                                    id="email"
                                    type="email"
                                    name="email"
                                    value={data.email}
                                    onChange={(e) => setData('email', e.target.value)}
                                    className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white rounded-2xl px-5 py-4 outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 transition shadow-sm text-sm"
                                    placeholder="nama@email.com"
                                    autoComplete="username"
                                    autoFocus
                                />
                                {errors.email && <p className="mt-2 text-xs font-semibold text-red-500 pl-1">{errors.email}</p>}
                            </div>

                            {/* Input Password */}
                            <div>
                                <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2 pl-1 transition-colors">Password</label>
                                <input
                                    id="password"
                                    type="password"
                                    name="password"
                                    value={data.password}
                                    onChange={(e) => setData('password', e.target.value)}
                                    className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white rounded-2xl px-5 py-4 outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 transition shadow-sm text-sm"
                                    placeholder="••••••••"
                                    autoComplete="current-password"
                                />
                                {errors.password && <p className="mt-2 text-xs font-semibold text-red-500 pl-1">{errors.password}</p>}
                            </div>

                            {/* Remember & Forgot Password */}
                            <div className="flex items-center justify-between px-1 pt-2 transition-colors">
                                <label className="flex items-center cursor-pointer">
                                    <input
                                        type="checkbox"
                                        name="remember"
                                        checked={data.remember}
                                        onChange={(e) => setData('remember', e.target.checked)}
                                        className="w-5 h-5 rounded-md border-gray-300 dark:border-gray-600 text-blue-600 shadow-sm focus:ring-blue-500 dark:bg-gray-800 transition-colors"
                                    />
                                    <span className="ms-3 text-sm font-medium text-gray-600 dark:text-gray-400 transition-colors">Ingat Saya</span>
                                </label>

                                {canResetPassword && (
                                    <Link
                                        href={route('password.request')}
                                        className="text-sm font-bold text-blue-600 dark:text-blue-400 hover:text-blue-700 transition"
                                    >
                                        Lupa sandi?
                                    </Link>
                                )}
                            </div>

                            {/* Tombol Login - Style Gradient */}
                            <div className="pt-4 transition-colors">
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className={`w-full bg-gradient-to-tr from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 text-white font-bold text-lg py-4 rounded-2xl shadow-xl transition-all active:scale-95 flex justify-center items-center ${processing ? 'opacity-70' : ''}`}
                                >
                                    {processing ? (
                                        <span className="flex items-center gap-2">
                                            <svg className="animate-spin -ml-1 mr-2 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                                            Masuk...
                                        </span>
                                    ) : 'Masuk Aplikasi'}
                                </button>
                            </div>
                        </form>

                        {/* Link Registrasi - Tengah Bawah Sheet */}
                        <div className="mt-8 mb-4 text-center text-sm text-gray-500 dark:text-gray-400 transition-colors">
                            Belum punya akun?{' '}
                            <Link
                                href={route('register')}
                                className="font-bold text-blue-600 dark:text-blue-400 hover:text-blue-700 transition ml-1"
                            >
                                Daftar Sekarang
                            </Link>
                        </div>
                    </div>

                </div>
            </div>

            {/* Animasi Slide Up Khusus untuk Tata Letak ini (karena left-1/2 -translate-x-1/2) */}
            <style dangerouslySetInnerHTML={{__html: `@keyframes slideUp { from { transform: translate(-50%, 100%); } to { transform: translate(-50%, 0); } }`}} />
        </div>
    );
}
