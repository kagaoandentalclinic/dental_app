import { useEffect, useState } from 'react';
import client from '../../api/client';

// Medical history items a dentist must see before treatment.
const ALERT_FLAGS = [
    { key: 'allergic_penicillin', label: 'Penicillin allergy', allergy: true },
    { key: 'allergic_codeine', label: 'Codeine allergy', allergy: true },
    { key: 'allergic_local_anesthetic', label: 'Local anesthetic allergy', allergy: true },
    { key: 'prolonged_bleeding', label: 'Prolonged bleeding' },
    { key: 'is_pregnant', label: 'Pregnant' },
    { key: 'heart_disease', label: 'Heart disease' },
    { key: 'abnormal_blood_pressure', label: 'Abnormal blood pressure' },
    { key: 'diabetes', label: 'Diabetes' },
    { key: 'epilepsy', label: 'Epilepsy' },
    { key: 'hepatitis', label: 'Hepatitis' },
    { key: 'rheumatic_fever', label: 'Rheumatic fever' },
];

function buildAlerts(history) {
    if (!history) return [];
    const alerts = ALERT_FLAGS.filter(flag => history[flag.key]).map(flag => flag.label);
    if (history.allergic_other_medications) {
        alerts.splice(0, 0, history.allergic_other_details
            ? `Allergy: ${history.allergic_other_details}`
            : 'Other medication allergy');
    }
    if (history.taking_medication && history.medication_details) {
        alerts.push(`On ${history.medication_details}`);
    }
    return alerts;
}

// Pinned under the patient header so allergies and risks are seen before treatment.
export default function MedicalAlertBanner({ patientId, refreshKey }) {
    const [alerts, setAlerts] = useState([]);

    useEffect(() => {
        let active = true;
        client.get(`/patients/${patientId}/medical-history`)
            .then(res => { if (active) setAlerts(buildAlerts(res.data)); })
            .catch(() => { if (active) setAlerts([]); });
        return () => { active = false; };
    }, [patientId, refreshKey]);

    if (alerts.length === 0) return null;

    return (
        <div role="note" className="alert-danger items-start">
            <span
                aria-hidden="true"
                className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-danger text-xs font-semibold text-white mt-0.5"
            >
                !
            </span>
            <p className="text-sm">
                <span className="font-semibold">Medical alert:</span> {alerts.join(' · ')}
            </p>
        </div>
    );
}
