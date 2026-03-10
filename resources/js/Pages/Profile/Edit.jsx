import React, { useState, useRef, useEffect } from 'react';
import { Head, Link, useForm, usePage } from '@inertiajs/react';

export default function Edit() {
    // Tangkap data user & pesan flash sukses dari Laravel
    const { auth, flash } = usePage().props;
    const user = auth.user;
    const fileInput = useRef();

    // Inisialisasi Form
    const { data, setData, post, processing, errors } = useForm({
        _method: 'patch',
        name: user.name,
        email: user.email,
        phone: user.phone || '',
        gender: user.gender || '',
        dob: user.dob || '',
        avatar: null,
    });

    const [preview, setPreview] = useState(user.avatar ? `/storage/${user.avatar}` : null);

    // State untuk Popup Notifikasi
    const [showToast, setShowToast] = useState(false);
    const [toastMessage, setToastMessage] = useState('');

    // Deteksi Dark Mode
    useEffect(() => {
        if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }, []);

    // Jalankan Toast jika ada flash success dari Laravel
    useEffect(() => {
        if (flash?.success) {
            setToastMessage(flash.success);
            setShowToast(true);
            const timer = setTimeout(() => setShowToast(false), 3000);
            return () => clearTimeout(timer);
        }
    }, [flash]);

    // Handle Ganti Foto
    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setData('avatar', file);
            setPreview(URL.createObjectURL(file));
        }
    };

    // Fungsi Submit
    const submit = (e) => {
        e.preventDefault();
        post(route('profile.update'), {
            preserveScroll: true,
        });
    };

    return (
        <div className="flex justify-center min-h-screen bg-gray-200 dark:bg-black font-sans text-gray-800 dark:text-gray-100 relative overflow-hidden transition-colors duration-300">
            <Head title="Full Profile" />

            {/* --- POPUP TOAST NOTIFICATION --- */}
            <div className={`absolute top-5 left-1/2 transform -translate-x-1/2 bg-green-500 text-white px-6 py-3 rounded-full shadow-lg font-bold text-sm transition-all duration-300 z-50 flex items-center gap-2 ${showToast ? 'translate-y-0 opacity-100' : '-translate-y-20 opacity-0'}`}>
                <span>✅ {toastMessage}</span>
            </div>

            <div className="w-full max-w-md bg-white dark:bg-gray-950 h-full min-h-screen flex flex-col relative shadow-2xl z-10 transition-colors duration-300">

                {/* --- HEADER --- */}
                <header className="bg-white dark:bg-gray-800 px-6 py-5 rounded-b-3xl shadow-sm z-20 flex justify-between items-center transition-colors duration-300 sticky top-0 border-b border-gray-100 dark:border-gray-700">
                    <div className="flex items-center gap-4">
                        <Link href={route('profile.index')} className="w-10 h-10 bg-gray-50 dark:bg-gray-700 rounded-full flex items-center justify-center text-gray-600 dark:text-gray-300 font-bold hover:scale-105 transition">
                            ←
                        </Link>
                        <h2 className="text-xl font-bold text-gray-900 dark:text-white">Full Profile</h2>
                    </div>
                </header>

                <main className="flex-1 overflow-y-auto no-scrollbar p-6 pb-24">
                    <form onSubmit={submit} className="space-y-6">

                        {/* --- BAGIAN UPLOAD FOTO --- */}
                        <div className="flex flex-col items-center justify-center mb-8 relative">
                            <div
                                onClick={() => fileInput.current.click()}
                                className="relative w-32 h-32 rounded-full border-4 border-blue-100 dark:border-blue-900 cursor-pointer overflow-hidden group shadow-md"
                            >
                                {preview ? (
                                    <img src={preview} alt="Preview" className="w-full h-full object-cover group-hover:opacity-50 transition" />
                                ) : (
                                    <div className="w-full h-full bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center text-4xl font-bold text-blue-600 dark:text-blue-400 group-hover:bg-blue-100 transition">
                                        {user.name.charAt(0)}
                                    </div>
                                )}

                                {/* Overlay Icon Camera */}
                                <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
                                    <span className="text-2xl">📷</span>
                                </div>
                            </div>
                            <p className="mt-3 text-sm text-gray-500 dark:text-gray-400 font-medium">Ketuk untuk ganti foto</p>

                            <input type="file" ref={fileInput} className="hidden" accept="image/png, image/jpeg, image/jpg, image/webp" onChange={handleImageChange} />
                            {errors.avatar && <p className="mt-1 text-xs text-red-500">{errors.avatar}</p>}
                        </div>

                        {/* --- FORM INPUT DATA --- */}
                        <div className="space-y-4">
                            <div>
                                <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1 pl-1">Nama Panggilan</label>
                                <input type="text" value={data.name} onChange={e => setData('name', e.target.value)} className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl px-5 py-3 text-sm outline-none focus:ring-2 focus:ring-blue-500 dark:text-white" required />
                                {errors.name && <p className="mt-1 text-xs text-red-500 pl-1">{errors.name}</p>}
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1 pl-1">Email</label>
                                <input type="email" value={data.email} onChange={e => setData('email', e.target.value)} className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl px-5 py-3 text-sm outline-none focus:ring-2 focus:ring-blue-500 dark:text-white" required />
                                {errors.email && <p className="mt-1 text-xs text-red-500 pl-1">{errors.email}</p>}
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1 pl-1">Nomor WhatsApp / HP</label>
                                <input type="tel" value={data.phone} onChange={e => setData('phone', e.target.value)} placeholder="Mulai dengan 08..." className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl px-5 py-3 text-sm outline-none focus:ring-2 focus:ring-blue-500 dark:text-white" />
                                {errors.phone && <p className="mt-1 text-xs text-red-500 pl-1">{errors.phone}</p>}
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1 pl-1">Tanggal Lahir <span className="text-gray-400 font-normal">(Untuk hitung umur)</span></label>
                                <input type="date" value={data.dob} onChange={e => setData('dob', e.target.value)} className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl px-5 py-3 text-sm outline-none focus:ring-2 focus:ring-blue-500 dark:text-white color-scheme-light dark:color-scheme-dark" />
                                {errors.dob && <p className="mt-1 text-xs text-red-500 pl-1">{errors.dob}</p>}
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-2 pl-1">Jenis Kelamin</label>
                                <div className="flex gap-3">
                                    <label className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-2xl border-2 cursor-pointer transition-all ${data.gender === 'Laki-laki' ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 font-bold' : 'border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-500'}`}>
                                        <input type="radio" name="gender" value="Laki-laki" className="hidden" onChange={e => setData('gender', e.target.value)} checked={data.gender === 'Laki-laki'} />
                                        👨 Laki-laki
                                    </label>
                                    <label className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-2xl border-2 cursor-pointer transition-all ${data.gender === 'Perempuan' ? 'border-pink-500 bg-pink-50 dark:bg-pink-900/30 text-pink-700 dark:text-pink-400 font-bold' : 'border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-500'}`}>
                                        <input type="radio" name="gender" value="Perempuan" className="hidden" onChange={e => setData('gender', e.target.value)} checked={data.gender === 'Perempuan'} />
                                        👩 Perempuan
                                    </label>
                                </div>
                                {errors.gender && <p className="mt-1 text-xs text-red-500 pl-1">{errors.gender}</p>}
                            </div>
                        </div>

                        {/* Tombol Simpan */}
                        <div className="pt-6">
                            <button type="submit" disabled={processing} className={`w-full bg-gradient-to-tr from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 text-white font-bold text-lg py-4 rounded-2xl shadow-xl transition-all active:scale-95 flex justify-center items-center ${processing ? 'opacity-70' : ''}`}>
                                {processing ? 'Menyimpan...' : 'Simpan Profile'}
                            </button>
                        </div>
                    </form>
                </main>
            </div>
        </div>
    );
}
