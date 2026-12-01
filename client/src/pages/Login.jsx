import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { User, Lock, Eye, EyeOff, MapPin, Phone, AlertCircle, Stethoscope } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import LoadingSpinner from '../components/LoadingSpinner';

export default function Login() {
    const [form, setForm] = useState({ username: '', password: '' });
    const [showPass, setShowPass] = useState(false);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { login, admin } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        if (admin) navigate('/admin/dashboard', { replace: true });
    }, [admin, navigate]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!form.username || !form.password) { setError('Please enter username and password.'); return; }
        setLoading(true); setError('');
        try {
            await login(form.username, form.password);
            navigate('/admin/dashboard', { replace: true });
        } catch (err) {
            setError(err.response?.data?.error || 'Login failed. Please check your credentials.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-dvh flex bg-bg">

            {/* ── Left brand panel ── */}
            <motion.div
                className="hidden lg:flex lg:w-5/12 xl:w-2/5 relative overflow-hidden bg-primary"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.15, ease: 'easeOut' }}
            >

                {/* Content */}
                <div className="relative flex flex-col items-center justify-center w-full px-12 text-white">
                    {/* Brand icon + logo */}
                    <motion.div
                        className="flex flex-col items-center mb-8"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.15, ease: 'easeOut' }}
                    >
                        <div className="w-16 h-16 rounded-2xl bg-white/15 border border-white/20 flex items-center justify-center mb-5">
                            <Stethoscope className="w-8 h-8 text-white" />
                        </div>
                        <img src="/logo.png" alt="Clinic Logo" className="w-56 h-auto object-contain" />
                        <p className="text-white/85 text-sm mt-3 text-center ">
                            Clinic Management System
                        </p>
                    </motion.div>

                    {/* Info card */}
                    <motion.div
                        className="bg-white/10 rounded-2xl p-5 w-full max-w-xs border border-white/20 shadow-lg"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.15, ease: 'easeOut' }}
                    >
                        <p className="font-semibold text-sm mb-3 text-white flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse-dot inline-block" />
                            Plaza Maestro Clinic
                        </p>
                        <div className="flex items-start gap-2.5 text-sm text-white/85 mb-2.5">
                            <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-white/85" />
                            <span className="leading-snug">Plaza Maestro Annex, Burgos St., Vigan City, Ilocos Sur</span>
                        </div>
                        <div className="flex items-center gap-2.5 text-sm text-white/85">
                            <Phone className="w-4 h-4 shrink-0 text-white/85" />
                            <span>Tel. 722-2420</span>
                        </div>
                    </motion.div>
                </div>
            </motion.div>

            {/* ── Right login form ── */}
            <motion.div
                className="flex-1 flex items-center justify-center bg-white p-6 sm:p-10"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.15, ease: 'easeOut' }}
            >
                <div className="w-full max-w-md">

                    {/* Mobile logo */}
                    <div className="lg:hidden flex items-center gap-3 mb-8">
                        <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center shadow-btn">
                            <Stethoscope className="w-5 h-5 text-white" />
                        </div>
                        <div>
                            <p className="font-bold text-text-primary leading-tight">Dental Health Records</p>
                            <p className="text-xs text-slate-500">Plaza Maestro Clinic</p>
                        </div>
                    </div>

                    {/* Heading */}
                    <div className="mb-8">
                        <h2 className="text-3xl font-bold text-text-primary">Welcome back</h2>
                        <p className="text-slate-500 text-sm mt-1.5">Sign in to your clinic account to continue</p>
                    </div>

                    {/* Form */}
                    <form onSubmit={handleSubmit} className="space-y-5">

                        {/* Username */}
                        <div>
                            <label className="form-label" htmlFor="username">Username</label>
                            <div className="relative">
                                <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                                <input
                                    id="username"
                                    type="text"
                                    placeholder="Enter your username"
                                    className="form-input pl-10"
                                    value={form.username}
                                    onChange={e => setForm(f => ({ ...f, username: e.target.value }))}
                                    autoComplete="username"
                                />
                            </div>
                        </div>

                        {/* Password */}
                        <div>
                            <label className="form-label" htmlFor="password">Password</label>
                            <div className="relative">
                                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                                <input
                                    id="password"
                                    type={showPass ? 'text' : 'password'}
                                    placeholder="Enter your password"
                                    className="form-input pl-10 pr-11"
                                    value={form.password}
                                    onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
                                    autoComplete="current-password"
                                />
                                <button
                                    type="button"
                                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-600 transition-colors"
                                    onClick={() => setShowPass(!showPass)}
                                >
                                    {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                </button>
                            </div>
                        </div>

                        {/* Error */}
                        {error && (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="flex items-center gap-2.5 text-sm text-red-700 bg-red-50 border border-red-200/60 rounded-xl px-3.5 py-2.5"
                            >
                                <AlertCircle className="w-4 h-4 shrink-0" />
                                <span>{error}</span>
                            </motion.div>
                        )}

                        {/* Submit */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="btn-primary w-full py-3 text-[15px] mt-2"
                        >
                            {loading
                                ? <><LoadingSpinner size="sm" /> Signing in...</>
                                : 'Sign In'
                            }
                        </button>
                    </form>

                    <p className="text-center text-xs text-slate-500 mt-10">
                        © 2026 Plaza Maestro Dental Clinic · Vigan City, Ilocos Sur
                    </p>
                </div>
            </motion.div>
        </div>
    );
}
