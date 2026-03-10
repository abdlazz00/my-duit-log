import { useEffect } from 'react';
import { Head, useForm } from '@inertiajs/react';

export default function ResetPassword({ token, email }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        token: token,
        email: email,
        password: '',
        password_confirmation: '',
    });

    useEffect(() => {
        if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
        return () => { reset('password', 'password_confirmation'); };
    }, []);

    const submit = (e) => {
        e.preventDefault();
        post(route('password.store'));
    };

    return (
        <div className="flex justify-center min-h-screen bg-gray-200 dark:bg-black font-sans text-gray-800 dark:text-gray-100 relative overflow-hidden transition-colors duration-300">
            <Head title="Buat Password Baru" />

            <div className="w-full max-w-md bg-gray-50 dark:bg-gray-950 min-h-screen flex flex-col relative shadow-2xl z-10 transition-colors duration-300 overflow-hidden">

                {/* --- HEADER --- */}
                <header className="bg-white dark:bg-gray-800 px-6 py-5 rounded-b-3xl shadow-sm z-10 flex justify-between items-center transition-colors duration-300 border-b border-gray-100 dark:border-gray-700">
                    <div>
                        <h1 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">inilah</h1>
                        <h2 className="text-xl font-bold text-gray-900 dark:text-white leading-none">my duit log 💸</h2>
                    </div>
                    <div className="w-10 h-10 bg-green-100 dark:bg-green-900/50 rounded-full flex items-center justify-center text-green-600 dark:text-green-400 font-bold border-2 border-white dark:border-gray-800 shadow-sm transition-colors duration-300">
                        🔐
                    </div>
                </header>

                {/* --- AREA TENGAH --- */}
                <main className="flex-1 flex flex-col items-center justify-center bg-gray-50 dark:bg-gray-950 p-8 transition-colors pb-24">
                    <div className="w-32 h-32 bg-green-100/30 dark:bg-green-900/30 rounded-full flex items-center justify-center text-6xl mb-4 shadow-inner border-4 border-white dark:border-gray-700 transition-colors duration-300">
                        🔐
                    </div>
                    <p className="mt-4 text-center text-lg text-gray-500 dark:text-gray-400 max-w-xs transition-colors">
                        Satu langkah lagi! Silakan buat password baru yang kuat.
                    </p>
                </main>

                {/* --- FORM SHEET --- */}
                <div className="fixed bottom-0 left-1/2 transform -translate-x-1/2 w-full max-w-md bg-white dark:bg-gray-800 rounded-t-[2.5rem] z-20 flex flex-col max-h-[85dvh] shadow-[0_-10px_40px_rgba(0,0,0,0.1)] transition-colors duration-300 animate-[slideUp_0.4s_ease-out]">

                    <div className="w-full flex justify-center pt-3 pb-2" style={{ cursor: 'default' }}>
                        <div className="w-12 h-1.5 bg-gray-300 dark:bg-gray-600 rounded-full transition-colors"></div>
                    </div>

                    <div className="p-8 pt-4 overflow-y-auto no-scrollbar pb-10 transition-colors">
                        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Password Baru</h3>

                        <form onSubmit={submit} className="space-y-4">

                            {/* Email Input (Bawaan token, disabled agar user tidak pusing) */}
                            <div>
                                <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1 pl-1 transition-colors">Email Akun</label>
                                <input
                                    type="email"
                                    value={data.email}
                                    className="w-full bg-gray-100 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 text-gray-500 dark:text-gray-400 rounded-2xl px-5 py-3 outline-none shadow-sm text-sm"
                                    disabled
                                />
                                {errors.email && <p className="mt-1 text-xs font-semibold text-red-500 pl-1">{errors.email}</p>}
                            </div>

                            {/* Password Baru */}
                            <div>
                                <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1 pl-1 transition-colors">Password Baru</label>
                                <input
                                    id="password"
                                    type="password"
                                    name="password"
                                    value={data.password}
                                    onChange={(e) => setData('password', e.target.value)}
                                    className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white rounded-2xl px-5 py-3 outline-none focus:ring-2 focus:ring-green-500 dark:focus:ring-green-400 transition shadow-sm text-sm"
                                    autoFocus
                                />
                                {errors.password && <p className="mt-1 text-xs font-semibold text-red-500 pl-1">{errors.password}</p>}
                            </div>

                            {/* Konfirmasi Password */}
                            <div>
                                <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1 pl-1 transition-colors">Konfirmasi Password Baru</label>
                                <input
                                    id="password_confirmation"
                                    type="password"
                                    name="password_confirmation"
                                    value={data.password_confirmation}
                                    onChange={(e) => setData('password_confirmation', e.target.value)}
                                    className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white rounded-2xl px-5 py-3 outline-none focus:ring-2 focus:ring-green-500 dark:focus:ring-green-400 transition shadow-sm text-sm"
                                />
                                {errors.password_confirmation && <p className="mt-1 text-xs font-semibold text-red-500 pl-1">{errors.password_confirmation}</p>}
                            </div>

                            <div className="pt-4 transition-colors">
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className={`w-full bg-gradient-to-tr from-green-600 to-green-500 hover:from-green-700 hover:to-green-600 text-white font-bold text-lg py-4 rounded-2xl shadow-xl transition-all active:scale-95 flex justify-center items-center ${processing ? 'opacity-70' : ''}`}
                                >
                                    {processing ? 'Menyimpan...' : 'Simpan Password Baru'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
            <style dangerouslySetInnerHTML={{__html: `@keyframes slideUp { from { transform: translate(-50%, 100%); } to { transform: translate(-50%, 0); } }`}} />
        </div>
    );
}
