import { Link } from 'react-router-dom';
import { Lock } from 'lucide-react';

// Shown when someone opens a page whose feature the clinic has switched off.
export default function FeatureUnavailable({
    title = 'Not available',
    message = 'This feature is currently turned off by the clinic.',
    backTo,
    backLabel = 'Go back',
}) {
    return (
        <div className="card max-w-lg mx-auto text-center py-10 animate-fade-up">
            <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center mx-auto mb-4">
                <Lock className="w-6 h-6 text-slate-500" aria-hidden="true" />
            </div>
            <h2 className="text-lg font-semibold text-text-primary">{title}</h2>
            <p className="text-sm text-text-secondary mt-2">{message}</p>
            {backTo && (
                <Link to={backTo} className="btn-secondary mt-6 inline-flex">
                    {backLabel}
                </Link>
            )}
        </div>
    );
}
