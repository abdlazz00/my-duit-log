import { useEffect } from 'react';
import { Head, useForm, Link } from '@inertiajs/react';

export default function ForgotPassword({ status }) {
    const { data, setData, post, processing, errors } = useForm({
        email: '',
    });

    // --- CEK DARK MODE SAAT LOAD ---
    useEffect(() => {
        if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }, []);

    const submit = (e) => {
        e.preventDefault();
        post(route('password.email'));
    };

    return (
        <div className="flex justify-center min-h-screen bg-gray-200 dark:bg-black font-sans text-gray-800 dark:text-gray-100 relative overflow-hidden transition-colors duration-300">
            <Head title="Lupa Password" />

            <div className="w-full max-w-md bg-gray-50 dark:bg-gray-950 min-h-screen flex flex-col relative shadow-2xl z-10 transition-colors duration-300 overflow-hidden">

                {/* --- HEADER --- */}
                <header className="bg-white dark:bg-gray-800 px-6 py-5 rounded-b-3xl shadow-sm z-10 flex justify-between items-center transition-colors duration-300 border-b border-gray-100 dark:border-gray-700">
                    <div>
                        <h1 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">inilah</h1>
                        <h2 className="text-xl font-bold text-gray-900 dark:text-white leading-none">my duit log 💸</h2>
                    </div>
                    <div className="w-10 h-10 bg-yellow-100 dark:bg-yellow-900/50 rounded-full flex items-center justify-center text-yellow-600 dark:text-yellow-400 font-bold border-2 border-white dark:border-gray-800 shadow-sm transition-colors duration-300">
                        🔑
                    </div>
                </header>

                {/* --- AREA TENGAH --- */}
                <main className="flex-1 flex flex-col items-center justify-center bg-gray-50 dark:bg-gray-950 p-8 transition-colors pb-32">
                    <div className="w-32 h-32 bg-yellow-100/30 dark:bg-yellow-900/30 rounded-full flex items-center justify-center text-6xl mb-4 shadow-inner border-4 border-white dark:border-gray-700 transition-colors duration-300">
                        🔑
                    </div>
                    <p className="mt-4 text-center text-lg text-gray-500 dark:text-gray-400 max-w-xs transition-colors">
                        Lupa sandi? Tenang, masukkan emailmu dan kami kirimkan link reset.
                    </p>
                </main>

                {/* --- FORM SHEET --- */}
                <div className="fixed bottom-0 left-1/2 transform -translate-x-1/2 w-full max-w-md bg-white dark:bg-gray-800 rounded-t-[2.5rem] z-20 flex flex-col max-h-[75dvh] shadow-[0_-10px_40px_rgba(0,0,0,0.1)] transition-colors duration-300 animate-[slideUp_0.4s_ease-out]">

                    <div className="w-full flex justify-center pt-3 pb-2" style={{ cursor: 'default' }}>
                        <div className="w-12 h-1.5 bg-gray-300 dark:bg-gray-600 rounded-full transition-colors"></div>
                    </div>

                    <div className="p-8 overflow-y-auto no-scrollbar pb-10 transition-colors">
                        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Reset Password</h3>

                        {status && <div className="mb-6 font-medium text-sm text-green-600 dark:text-green-400 p-4 bg-green-50 dark:bg-green-900/30 rounded-xl transition-colors text-center border border-green-100 dark:border-green-800">{status}</div>}

                        <form onSubmit={submit} className="space-y-6">
                            <div>
                                <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2 pl-1 transition-colors">Email Terdaftar</label>
                                <input
                                    id="email"
                                    type="email"
                                    name="email"
                                    value={data.email}
                                    onChange={(e) => setData('email', e.target.value)}
                                    className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white rounded-2xl px-5 py-4 outline-none focus:ring-2 focus:ring-yellow-500 dark:focus:ring-yellow-400 transition shadow-sm text-sm"
                                    placeholder="nama@email.com"
                                    autoFocus
                                />
                                {errors.email && <p className="mt-2 text-xs font-semibold text-red-500 pl-1">{errors.email}</p>}
                            </div>

                            <div className="pt-2 transition-colors">
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className={`w-full bg-gradient-to-tr from-yellow-500 to-yellow-400 hover:from-yellow-600 hover:to-yellow-500 text-white font-bold text-lg py-4 rounded-2xl shadow-xl transition-all active:scale-95 flex justify-center items-center ${processing ? 'opacity-70' : ''}`}
                                >
                                    {processing ? 'Mengirim...' : 'Kirim Link Reset'}
                                </button>
                            </div>
                        </form>

                        <div className="mt-8 mb-4 text-center text-sm text-gray-500 dark:text-gray-400 transition-colors">
                            Ingat passwordnya?{' '}
                            <Link href={route('login')} className="font-bold text-yellow-600 dark:text-yellow-400 hover:text-yellow-700 transition ml-1">
                                Kembali ke Login
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
            <style dangerouslySetInnerHTML={{__html: `@keyframes slideUp { from { transform: translate(-50%, 100%); } to { transform: translate(-50%, 0); } }`}} />
        </div>
    );
}
