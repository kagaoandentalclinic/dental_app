import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { CalendarClock, Check, X, Phone, RefreshCw, Inbox } from 'lucide-react';
import client from '../api/client';
import { useToast } from '../components/Toast';
import { useAuth } from '../context/AuthContext';
import { capitalize, formatDateTime } from '../utils/helpers';
import SaveLabel from '../components/SaveLabel';
import { SkeletonCardList } from '../components/Skeletons';
import useFlashRows from '../components/useFlashRows';
import EmptyState from '../components/EmptyState';
import ConfirmDialog from '../components/ConfirmDialog';

// Shown in place of the appointment calendar while the appointment module is switched off,
// so requests from the public Appointment Request Form can still be handled.
export default function AppointmentRequests() {
    const toast = useToast();
    const { admin } = useAuth();
    const [requests, setRequests] = useState([]);
    const [loading, setLoading] = useState(true);
    const [busyId, setBusyId] = useState(null);
    const [declineTarget, setDeclineTarget] = useState(null);
    const { track, isFlashing } = useFlashRows();

    const fetchRequests = useCallback(async () => {
        setLoading(true);
        try {
            const res = await client.get('/appointments/requests');
            setRequests(res.data);
            // Requests that arrived since the last refresh glow briefly.
            track(res.data.map((item) => item.id));
        } catch {
            toast.error('Failed to load appointment requests');
        } finally {
            setLoading(false);
        }
    }, []); // eslint-disable-line react-hooks/exhaustive-deps

    useEffect(() => { fetchRequests(); }, [fetchRequests]);

    const updateStatus = async (request, status) => {
        setBusyId(request.id);
        try {
            await client.patch(`/appointments/requests/${request.id}`, { status });
            setRequests((list) => list.filter((item) => item.id !== request.id));
            toast.success(status === 'scheduled' ? 'Request confirmed' : 'Request declined');
        } catch (err) {
            toast.error(err.response?.data?.error || 'Failed to update the request');
            fetchRequests();
        } finally {
            setBusyId(null);
        }
    };

    return (
        <div className="space-y-5 animate-fade-up">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div>
                    <h1 className="text-xl font-bold text-text-primary">Appointment Requests</h1>
                    <p className="text-sm text-slate-500 mt-0.5">
                        Requests sent through the online Appointment Request Form.
                        {admin?.role === 'admin'
                            ? ' The full appointment calendar can be turned on in Settings → Features.'
                            : ' The full appointment calendar is currently turned off.'}
                    </p>
                </div>
                <button type="button" className="btn-secondary w-full sm:w-auto" onClick={fetchRequests} disabled={loading}>
                    <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} aria-hidden="true" /> Refresh
                </button>
            </div>

            {loading && requests.length === 0 ? (
                <SkeletonCardList label="Loading appointment requests" />
            ) : requests.length === 0 ? (
                <div className="card">
                    <EmptyState
                        icon={Inbox}
                        title="No pending requests"
                        message="New requests from the Appointment Request Form will appear here."
                    />
                </div>
            ) : (
                <div className="space-y-3">
                    <AnimatePresence initial={false}>
                        {requests.map((request) => (
                            <motion.div
                                key={request.id}
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 0.15, ease: 'easeOut' }}
                                className={`card ${isFlashing(request.id) ? 'animate-flash' : ''}`}
                            >
                                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                                    <div className="min-w-0 flex-1">
                                        <div className="flex flex-wrap items-center gap-2 mb-1">
                                            <Link
                                                to={`/patients/${request.patient_id}`}
                                                className="font-semibold text-text-primary hover:text-primary"
                                            >
                                                {request.last_name}, {request.first_name}
                                            </Link>
                                            <span className="badge-amber">Pending</span>
                                            <span className="badge-gray">
                                                {request.source === 'patient_portal' ? 'Patient portal' : 'Request form'}
                                            </span>
                                        </div>
                                        <p className="flex items-center gap-1.5 text-sm text-text-primary">
                                            <CalendarClock className="w-4 h-4 text-primary" aria-hidden="true" />
                                            {formatDateTime(request.appointment_date)} · {capitalize(request.appointment_type)}
                                        </p>
                                        {request.phone && (
                                            <p className="flex items-center gap-1.5 text-sm text-text-secondary mt-1">
                                                <Phone className="w-3.5 h-3.5" aria-hidden="true" /> {request.phone}
                                            </p>
                                        )}
                                        {request.notes && <p className="text-sm text-text-secondary mt-2 italic">"{request.notes}"</p>}
                                        <p className="text-xs text-slate-500 mt-2">Submitted {formatDateTime(request.created_at)}</p>
                                    </div>
                                    <div className="flex flex-col-reverse sm:flex-row gap-2 shrink-0">
                                        <button
                                            type="button"
                                            className="btn-secondary"
                                            disabled={busyId === request.id}
                                            onClick={() => setDeclineTarget(request)}
                                        >
                                            <X className="w-4 h-4" aria-hidden="true" /> Decline
                                        </button>
                                        <button
                                            type="button"
                                            className="btn-primary"
                                            disabled={busyId === request.id}
                                            onClick={() => updateStatus(request, 'scheduled')}
                                        >
                                            <SaveLabel
                                                saving={busyId === request.id}
                                                busy="Saving…"
                                                idle={<><Check className="w-4 h-4" aria-hidden="true" /> Confirm</>}
                                            />
                                        </button>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>
            )}

            <ConfirmDialog
                isOpen={!!declineTarget}
                title="Decline request"
                message={`Decline the request from ${declineTarget?.first_name || ''} ${declineTarget?.last_name || ''} for ${declineTarget ? formatDateTime(declineTarget.appointment_date) : ''}?`}
                confirmLabel="Decline"
                onConfirm={() => { const target = declineTarget; setDeclineTarget(null); updateStatus(target, 'cancelled'); }}
                onCancel={() => setDeclineTarget(null)}
            />
        </div>
    );
}
