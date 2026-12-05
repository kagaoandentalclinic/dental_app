import { NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Home, Users, UserPlus, Calendar, Settings, LogOut, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useFeatureFlags } from '../context/FeatureFlagsContext';
import { getInitials, capitalize } from '../utils/helpers';

const navItems = [
    { to: '/dashboard',    icon: Home,     label: 'Dashboard'    },
    { to: '/appointments', icon: Calendar, label: 'Appointments' },
    { to: '/patients',     icon: Users,    label: 'Patients'     },
    { to: '/patients/new', icon: UserPlus, label: 'Add Patient'  },
    { to: '/settings',     icon: Settings, label: 'Settings'     },
];

export default function Sidebar({ open, onClose }) {
    const { admin, logout } = useAuth();
    const { flags } = useFeatureFlags();
    const location = useLocation();
    // With the appointment module off, the same page lists form requests only.
    const visibleNavItems = navItems.map(item => (
        item.to === '/appointments' && !flags.appointments ? { ...item, label: 'Appointment Requests' } : item
    ));

    return (
        <>
            {/* Mobile backdrop */}
            <AnimatePresence>
                {open && (
                    <motion.div
                        className="fixed inset-0 bg-slate-900/40 z-30 lg:hidden"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                    />
                )}
            </AnimatePresence>

            {/* Sidebar panel — deep teal so the white logo sits on it without a box */}
            <aside
                className={`
                    fixed inset-y-0 left-0 z-40 w-64 flex flex-col bg-primary-700 text-white
                    lg:static lg:z-auto transition-transform duration-150 ease-out
                    lg:translate-x-0 ${open ? 'translate-x-0' : '-translate-x-full'}
                `}
            >
                {/* Logo area */}
                <div className="flex items-center justify-between gap-2 px-5 py-5 border-b border-white/10">
                    <img
                        src="/logo.png"
                        alt="Kagaoan Dental Clinic"
                        className="w-40 h-auto object-contain"
                    />
                    <button
                        onClick={onClose}
                        aria-label="Close menu"
                        className="lg:hidden inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-md text-white/85 hover:bg-white/10 hover:text-white focus-visible:outline-white"
                    >
                        <X className="w-5 h-5" aria-hidden="true" />
                    </button>
                </div>

                {/* Nav */}
                <nav aria-label="Main" className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
                    {visibleNavItems.map((item) => {
                        const isActive = location.pathname === item.to
                            || (item.to !== '/dashboard' && location.pathname.startsWith(item.to));
                        return (
                            <NavLink
                                key={item.to}
                                to={item.to}
                                onClick={onClose}
                                // A className function stops NavLink adding its own "active" class,
                                // so the prefix match below decides the current page.
                                className={() => `nav-item ${isActive ? 'active' : ''}`}
                                aria-current={isActive ? 'page' : undefined}
                            >
                                <item.icon className="w-5 h-5 shrink-0" aria-hidden="true" />
                                <span>{item.label}</span>
                            </NavLink>
                        );
                    })}
                </nav>

                {/* User footer */}
                <div className="px-3 py-4 border-t border-white/10">
                    <div className="flex items-center gap-3 px-2 py-2 mb-2">
                        {admin?.profile_photo ? (
                            <img
                                src={admin.profile_photo}
                                alt={admin.full_name}
                                className="w-9 h-9 rounded-full object-cover shrink-0 border border-white/30"
                            />
                        ) : (
                            <div className="w-9 h-9 rounded-full flex items-center justify-center shrink-0 bg-white/15 text-white font-semibold text-sm">
                                {getInitials(admin?.full_name || 'Admin')}
                            </div>
                        )}
                        <div className="flex-1 min-w-0">
                            <p className="text-white text-sm font-semibold truncate leading-tight">
                                {admin?.full_name}
                            </p>
                            <p className="text-white/75 text-xs leading-tight">
                                {capitalize(admin?.role || 'admin')}
                            </p>
                        </div>
                    </div>

                    <button
                        onClick={logout}
                        className="w-full nav-item"
                    >
                        <LogOut className="w-5 h-5" aria-hidden="true" />
                        <span>Sign out</span>
                    </button>
                </div>
            </aside>
        </>
    );
}
