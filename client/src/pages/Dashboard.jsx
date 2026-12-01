import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Users, Calendar, Clock, Eye, AlertTriangle, Plus, ArrowRight } from 'lucide-react';
import client from '../api/client';
import { formatDate, formatName, calcAge, formatCurrency } from '../utils/helpers';
import RevenueSection from './RevenueSection';
import { useFeatureFlags } from '../context/FeatureFlagsContext';
import CountUp from '../components/CountUp';

const fadeUp = (i) => ({
    initial: { opacity: 0, y: 18 },
    animate: { opacity: 1, y: 0 },
    transition: { delay: i * 0.07, duration: 0.38, ease: [0.22, 1, 0.36, 1] },
});



// Stat card configurations (revenue moved to RevenueSection)
const STAT_CARDS = [
    {
        key: 'totalPatients',
        icon: Users,
        label: 'Total Patients',
        color: 'primary',
        to: '/patients',
        hint: 'View all patients',
    },
    {
        key: 'appointmentsToday',
        icon: Calendar,
        label: "Today's Appointments",
        color: 'info',
        to: '/appointments',
        hint: 'View today\'s schedule',
    },
    {
        key: 'upcomingAppointments',
        icon: Clock,
        label: 'Upcoming (30d)',
        color: 'warning',
        to: '/appointments',
        hint: 'View upcoming appointments',
    },
];

// Literal class names so Tailwind's content scanner can see them (dynamic template
// strings like `bg-${color}` aren't detected by the JIT scanner).
const STAT_BOX_BG = {
    primary: 'bg-primary',
    info: 'bg-info',
    warning: 'bg-warning',
    danger: 'bg-danger',
};

function StatCard({ icon: Icon, label, value, color, to, hint, index, loading }) {
    return (
        <motion.div
            {...fadeUp(index)}
            whileTap={{ scale: 0.98 }}
            className={`stat-box ${STAT_BOX_BG[color]} group`}
        >
            <Icon className="stat-box-icon w-24 h-24 transition-transform duration-300 ease-out group-hover:scale-110 group-hover:-rotate-6" strokeWidth={1.5} />

            <Link to={to} className="stat-box-body no-underline">
                {loading ? (
                    <span className="inline-block w-16 h-8 rounded bg-white/25 animate-pulse" />
                ) : (
                    <p className="stat-box-value"><CountUp value={value ?? 0} /></p>
                )}
                <p className="stat-box-label">{label}</p>
            </Link>

            <Link to={to} className="stat-box-footer text-white no-underline">
                {hint}
                <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
        </motion.div>
    );
}



function PatientAvatar({ patient }) {
    if (patient.profile_photo) {
        return (
            <img
                src={patient.profile_photo}
                alt=""
                className="w-8 h-8 rounded-full object-cover shrink-0 border-2 border-white shadow-sm"
            />
        );
    }
    return (
        <div className="w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs shrink-0 bg-slate-100 text-slate-600">
            {patient.first_name?.[0]}{patient.last_name?.[0]}
        </div>
    );
}

function SkeletonRow({ cols = 5 }) {
    return (
        <tr>
            {Array.from({ length: cols }).map((_, i) => (
                <td key={i} className="px-4 py-3.5">
                    <div className="skeleton h-3.5 rounded w-full" />
                </td>
            ))}
        </tr>
    );
}

export default function Dashboard() {
    const { flags } = useFeatureFlags();
    // Appointment counters only make sense while the appointment module is on.
    const visibleStatCards = STAT_CARDS.filter(card =>
        flags.appointments || !['appointmentsToday', 'upcomingAppointments'].includes(card.key)
    );
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const fetchStats = useCallback(async () => {
        setLoading(true);
        setError('');
        try {
            const res = await client.get('/dashboard/stats');
            setStats(res.data);
        } catch (err) {
            console.error('Dashboard stats fetch failed', err);
            setStats({
                totalPatients: 0,
                appointmentsToday: 0,
                upcomingAppointments: 0,
                recentPatients: [],
                outstandingPatients: [],
            });
            setError(err.response?.data?.error || 'Failed to load dashboard stats.');
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        let cancelled = false;
        (async () => {
            if (!cancelled) {
                await fetchStats();
            }
        })();
        return () => { cancelled = true; };
    }, [fetchStats]);

    return (
        <div className="space-y-6 animate-fade-up">

            {/* ── Page Header + Quick Actions ── */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div>
                    <h1 className="text-xl font-bold text-text-primary">Dashboard Overview</h1>
                    <p className="text-sm text-slate-500 mt-0.5">
                        {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                    </p>
                </div>
                {/* Quick action buttons — like in the reference */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 w-full sm:w-auto shrink-0">
                    {flags.appointments && (
                        <Link
                            to="/appointments"
                            className="btn-secondary text-sm py-2 px-4 w-full sm:w-auto"
                        >
                            <Calendar className="w-4 h-4" />
                            <span className="hidden sm:inline">Make Appointment</span>
                            <span className="sm:hidden">Make Appointment</span>
                        </Link>
                    )}
                    <Link
                        to="/patients/new"
                        className="btn-primary text-sm py-2 px-4 w-full sm:w-auto"
                    >
                        <Plus className="w-4 h-4" />
                        <span className="hidden sm:inline">Add Patient</span>
                        <span className="sm:hidden">Add Patient</span>
                    </Link>
                </div>
            </div>

            {/* ── Stat Cards (3 summary metrics) ── */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {visibleStatCards.map((cfg, i) => (
                    <StatCard
                        key={cfg.key}
                        index={i}
                        icon={cfg.icon}
                        label={cfg.label}
                        value={stats?.[cfg.key]}
                        color={cfg.color}
                        to={cfg.to}
                        hint={cfg.hint}
                        loading={loading}
                    />
                ))}
            </div>

            {/* ── Revenue Overview Section ── */}
            {error && (
                <div className="rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                    <p className="text-sm text-amber-800">{error}</p>
                    <button type="button" className="btn-secondary text-sm" onClick={fetchStats}>
                        Retry
                    </button>
                </div>
            )}

            <RevenueSection />

            {/* ── Tables Row ── */}
            <div className="grid grid-cols-1 gap-5">

                {/* Recent Patients */}
                <motion.div {...fadeUp(4)} className="card overflow-hidden p-0">
                    {/* Card header */}
                    <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
                        <div>
                            <h2 className="font-semibold text-text-primary">Recent Patients</h2>
                            <p className="text-xs text-slate-500 mt-0.5">Latest registered patients</p>
                        </div>
                        <Link
                            to="/patients?sort=created_at&order=desc"
                            className="flex items-center gap-1 text-xs font-semibold text-primary hover:text-primary-light transition-colors"
                        >
                            View all <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="data-table w-full">
                            <thead>
                                <tr>
                                    <th>Patient</th>
                                    <th className="hidden sm:table-cell">Age</th>
                                    <th className="hidden sm:table-cell">Last Visit</th>
                                    <th>Status</th>
                                    <th></th>
                                </tr>
                            </thead>
                            <tbody>
                                {loading ? (
                                    [1, 2, 3, 4, 5].map(i => <SkeletonRow key={i} cols={5} />)
                                ) : stats?.recentPatients?.length ? (
                                    stats.recentPatients.map(p => (
                                        <tr key={p.id}>
                                            <td>
                                                <div className="flex items-center gap-3">
                                                    <PatientAvatar patient={p} />
                                                    <div>
                                                        <p className="font-medium text-text-primary text-sm leading-tight">
                                                            {formatName(p, 'last-first')}
                                                        </p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="hidden sm:table-cell text-slate-500">{calcAge(p.date_of_birth)} yrs</td>
                                            <td className="hidden sm:table-cell text-slate-500 text-sm">
                                                {p.last_visit ? formatDate(p.last_visit) : (
                                                    <span className="text-slate-500 italic">No visits</span>
                                                )}
                                            </td>
                                            <td>
                                                {parseInt(p.dental_issues) > 0
                                                    ? <span className="badge-red">{p.dental_issues} issue{p.dental_issues !== '1' ? 's' : ''}</span>
                                                    : <span className="badge-green">Healthy</span>
                                                }
                                            </td>
                                            <td>
                                                <Link
                                                    to={`/patients/${p.id}`}
                                                    className="btn-ghost text-xs py-1.5 px-3 gap-1.5 active:scale-95"
                                                >
                                                    <Eye className="w-3.5 h-3.5" />
                                                    View
                                                </Link>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan={5} className="py-12 text-center text-slate-500">
                                            <Users className="w-8 h-8 mx-auto mb-2 text-slate-200" />
                                            <p>No patients yet</p>
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </motion.div>

                {/* Outstanding Balances */}
                <motion.div {...fadeUp(5)} className="card overflow-hidden p-0">
                    <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
                        <div className="flex items-center gap-2">
                            <div className="w-6 h-6 rounded-lg bg-red-50 flex items-center justify-center">
                                <AlertTriangle className="w-3.5 h-3.5 text-red-700" />
                            </div>
                            <div>
                                <h2 className="font-semibold text-text-primary">Outstanding Balances</h2>
                                <p className="text-xs text-slate-500 mt-0.5">Patients with unpaid visits</p>
                            </div>
                        </div>
                        <Link
                            to="/patients?outstanding=1"
                            className="flex items-center gap-1 text-xs font-semibold text-primary hover:text-primary-light transition-colors"
                        >
                            View all <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="data-table w-full">
                            <thead>
                                <tr>
                                    <th>Patient</th>
                                    <th className="hidden sm:table-cell">Unpaid Visits</th>
                                    <th>Amount Owed</th>
                                    <th className="hidden sm:table-cell">Last Visit</th>
                                    <th></th>
                                </tr>
                            </thead>
                            <tbody>
                                {loading ? (
                                    [1, 2, 3].map(i => <SkeletonRow key={i} cols={5} />)
                                ) : stats?.outstandingPatients?.length ? (
                                    stats.outstandingPatients.map(p => (
                                        <tr key={p.id}>
                                            <td>
                                                <div className="flex items-center gap-3">
                                                    <PatientAvatar patient={p} />
                                                    <span className="font-medium text-text-primary text-sm">
                                                        {formatName(p, 'last-first')}
                                                    </span>
                                                </div>
                                            </td>
                                            <td className="hidden sm:table-cell">
                                                <span className="badge-amber">
                                                    {parseInt(p.pending_visits)} visit{parseInt(p.pending_visits) !== 1 ? 's' : ''}
                                                </span>
                                            </td>
                                            <td>
                                                <span className="font-semibold text-red-700">
                                                    {formatCurrency(parseFloat(p.outstanding_amount))}
                                                </span>
                                            </td>
                                            <td className="hidden sm:table-cell text-slate-500 text-sm">
                                                {p.last_visit ? formatDate(p.last_visit) : '—'}
                                            </td>
                                            <td>
                                                <Link
                                                    to={`/patients/${p.id}`}
                                                    className="btn-ghost text-xs py-1.5 px-3 gap-1.5 active:scale-95"
                                                >
                                                    <Eye className="w-3.5 h-3.5" />
                                                    View
                                                </Link>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan={5} className="py-12 text-center text-slate-500">
                                            <div className="w-8 h-8 mx-auto mb-2 rounded-full bg-green-100 flex items-center justify-center">
                                                <span className="text-green-700 text-lg">✓</span>
                                            </div>
                                            <p>No outstanding balances</p>
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </motion.div>

            </div>
        </div>
    );
}
