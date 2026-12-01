import { useState } from 'react';
import Modal from '../../components/Modal';
import { TOOTH_STATUSES, TOOTH_NAMES, RESTORATION_CLASSES, RESTORATION_CLASS_STATUSES } from '../../utils/constants';

export default function ToothStatusModal({ tooth, notation = 'Universal', displayNumber, toothName, onSave, onClose }) {
    const { number, tooth: toothData, isExtra } = tooth;
    const [status, setStatus] = useState(toothData?.status || 'healthy');
    const [notes, setNotes] = useState(toothData?.notes || '');
    const [restorationClass, setRestorationClass] = useState(toothData?.surface || '');
    const showRestorationClass = RESTORATION_CLASS_STATUSES.includes(status);

    const handleSave = () => {
        onSave(number, {
            status,
            notes: notes || null,
            surface: showRestorationClass && restorationClass ? restorationClass : null,
        });
    };

    const title = isExtra
        ? `${toothData?.extra_label || 'Extra Tooth'} (#${number})`
        : `Tooth ${displayNumber || number}`;

    const subtitle = isExtra
        ? 'Supernumerary tooth'
        : `${notation} notation${toothName || TOOTH_NAMES[number] ? ` · ${toothName || TOOTH_NAMES[number]}` : ''}`;

    return (
        <Modal
            isOpen={true}
            onClose={onClose}
            title={title}
            size="sm"
            footer={
                <>
                    <button className="btn-secondary" onClick={onClose}>Cancel</button>
                    <button className="btn-primary" onClick={handleSave}>Apply</button>
                </>
            }
        >
            <div className="space-y-4">
                <p className="text-sm text-text-secondary">{subtitle}</p>
                <div>
                    <label className="form-label">Status</label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-1">
                        {TOOTH_STATUSES.map(s => (
                            <button
                                key={s.value}
                                type="button"
                                onClick={() => setStatus(s.value)}
                                className={`flex items-center gap-2 px-3 py-2 rounded-lg border text-sm font-medium text-left transition-all ${
                                    status === s.value
                                        ? 'border-primary ring-2 ring-primary/20'
                                        : 'border-border hover:border-primary/40'
                                }`}
                                style={status === s.value ? { backgroundColor: s.bg, color: s.text } : {}}
                            >
                                <span
                                    className="tooth-code shrink-0 border"
                                    style={s.code
                                        ? { backgroundColor: s.color, borderColor: s.color, color: '#FFFFFF' }
                                        : { backgroundColor: '#FFFFFF', borderColor: s.color, color: s.text }}
                                    aria-hidden="true"
                                >
                                    {s.code || '–'}
                                </span>
                                {s.label}
                            </button>
                        ))}
                    </div>
                </div>
                {showRestorationClass && (
                    <div>
                        <label className="form-label">Restoration Class</label>
                        <select
                            className="form-select"
                            value={restorationClass}
                            onChange={e => setRestorationClass(e.target.value)}
                        >
                            <option value="">Not specified</option>
                            {RESTORATION_CLASSES.map(c => <option key={c} value={c}>{c}</option>)}
                            {restorationClass && !RESTORATION_CLASSES.includes(restorationClass) && (
                                <option value={restorationClass}>{restorationClass}</option>
                            )}
                        </select>
                    </div>
                )}
                <div>
                    <label className="form-label">Notes</label>
                    <textarea
                        className="form-textarea"
                        rows={2}
                        placeholder="Optional notes for this tooth..."
                        value={notes}
                        onChange={e => setNotes(e.target.value)}
                    />
                </div>
            </div>
        </Modal>
    );
}
