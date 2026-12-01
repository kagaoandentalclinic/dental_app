import { Link, Navigate } from 'react-router-dom';
import { ChevronRight, Stethoscope } from 'lucide-react';
import usePortalFeatures from '../portal/usePortalFeatures';
import LoadingSpinner from '../components/LoadingSpinner';

export default function LandingPage() {
    const features = usePortalFeatures();

    // The patient-facing start page follows the "Patient portal sign-up" switch:
    // while it is off, the site's home address goes straight to the staff login.
    if (!features) {
        return <div className="min-h-screen flex items-center justify-center bg-bg"><LoadingSpinner size="lg" /></div>;
    }
    if (!features.signupEnabled) {
        return <Navigate to="/admin/login" replace />;
    }

    return (
        <div className="min-h-screen bg-slate-50">
            <div className="mx-auto flex min-h-screen max-w-6xl flex-col items-center justify-center px-4 py-6 sm:px-6 sm:py-12">
                <div className="w-full max-w-4xl rounded-2xl border border-slate-200 bg-white p-5 sm:p-10">
                    <div className="flex flex-col items-center text-center">
                        <div className="mb-4 rounded-xl bg-primary px-6 py-4 sm:mb-6 sm:px-8 sm:py-5">
                            <img src="/logo.png" alt="Kagaoan Dental Clinic" className="w-40 max-w-full object-contain sm:w-56" />
                        </div>
                        <p className="text-xs font-semibold text-primary sm:text-sm">Kagaoan Dental Clinic</p>
                        <h1 className="mt-2 text-3xl font-bold text-text-primary sm:mt-3 sm:text-3xl">Choose Your Access</h1>
                        <p className="mt-2 text-sm text-text-secondary sm:mt-3 sm:text-lg">Your smile, our priority</p>
                    </div>

                    <div className="mt-6 flex justify-center sm:mt-10">
                        <Link
                            to="/portal"
                            className="group w-full max-w-sm rounded-xl border border-slate-200 bg-white p-5 text-left transition-colors hover:border-primary-200 sm:p-6"
                        >
                            <div className="flex h-12 w-12 items-center justify-center rounded-md bg-primary text-white">
                                <Stethoscope className="w-6 h-6 sm:w-7 sm:h-7" />
                            </div>
                            <h2 className="mt-4 text-xl font-bold text-text-primary sm:mt-6 sm:text-2xl">I'm a Patient</h2>
                            <p className="mt-1.5 text-sm leading-6 text-text-secondary">
                                Log in, register, request an appointment, and view your visit history from your device.
                            </p>
                            <div className="mt-4 inline-flex items-center gap-2 font-semibold text-primary sm:mt-6">
                                Go to Patient Portal
                                <ChevronRight className="w-4 h-4 transition-transform " />
                            </div>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
