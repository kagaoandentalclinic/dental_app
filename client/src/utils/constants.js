// Tooth statuses — four colour groups (design system v1); every state also carries a short code
// so the chart never relies on colour alone.
const TOOTH_GROUPS = {
    healthy:  { color: '#868FA0', bg: '#FFFFFF', text: '#344054' },
    treat:    { color: '#C0362C', bg: '#FDEEED', text: '#912018' },  // needs treatment
    restored: { color: '#1F5FAD', bg: '#E8F0FA', text: '#1A4F8F' },
    absent:   { color: '#667085', bg: '#F5F7F9', text: '#344054' },
};

export const TOOTH_STATUSES = [
    { value: 'healthy',       label: 'Healthy',       code: '',   group: 'healthy',  ...TOOTH_GROUPS.healthy },
    { value: 'cavity',        label: 'Caries',        code: 'C',  group: 'treat',    ...TOOTH_GROUPS.treat },
    { value: 'root_fragment', label: 'Root Fragment', code: 'RF', group: 'treat',    ...TOOTH_GROUPS.treat },
    { value: 'filled',        label: 'Filled',        code: 'F',  group: 'restored', ...TOOTH_GROUPS.restored },
    { value: 'crown',         label: 'Crown',         code: 'Cr', group: 'restored', ...TOOTH_GROUPS.restored },
    { value: 'root_canal',    label: 'Root Canal',    code: 'RC', group: 'restored', ...TOOTH_GROUPS.restored },
    { value: 'implant',       label: 'Implant',       code: 'Im', group: 'restored', ...TOOTH_GROUPS.restored },
    { value: 'bridge',        label: 'Bridge',        code: 'Br', group: 'restored', ...TOOTH_GROUPS.restored },
    { value: 'veneer',        label: 'Veneer',        code: 'V',  group: 'restored', ...TOOTH_GROUPS.restored },
    { value: 'missing',       label: 'Missing',       code: 'M',  group: 'absent',   ...TOOTH_GROUPS.absent },
    { value: 'extracted',     label: 'Extracted',     code: 'X',  group: 'absent',   ...TOOTH_GROUPS.absent },
];

export const TOOTH_STATUS_MAP = Object.fromEntries(TOOTH_STATUSES.map(s => [s.value, s]));

// Tooth names (Universal Numbering System)
export const TOOTH_NAMES = {
    1: 'Upper Right Third Molar', 2: 'Upper Right Second Molar', 3: 'Upper Right First Molar',
    4: 'Upper Right Second Premolar', 5: 'Upper Right First Premolar', 6: 'Upper Right Canine',
    7: 'Upper Right Lateral Incisor', 8: 'Upper Right Central Incisor',
    9: 'Upper Left Central Incisor', 10: 'Upper Left Lateral Incisor', 11: 'Upper Left Canine',
    12: 'Upper Left First Premolar', 13: 'Upper Left Second Premolar', 14: 'Upper Left First Molar',
    15: 'Upper Left Second Molar', 16: 'Upper Left Third Molar',
    17: 'Lower Left Third Molar', 18: 'Lower Left Second Molar', 19: 'Lower Left First Molar',
    20: 'Lower Left Second Premolar', 21: 'Lower Left First Premolar', 22: 'Lower Left Canine',
    23: 'Lower Left Lateral Incisor', 24: 'Lower Left Central Incisor',
    25: 'Lower Right Central Incisor', 26: 'Lower Right Lateral Incisor', 27: 'Lower Right Canine',
    28: 'Lower Right First Premolar', 29: 'Lower Right Second Premolar', 30: 'Lower Right First Molar',
    31: 'Lower Right Second Molar', 32: 'Lower Right Third Molar',
};

export const TOOTH_SURFACES = ['Mesial', 'Distal', 'Occlusal', 'Buccal', 'Lingual'];

// G.V. Black restoration / cavity classes (used by visit treatments and the dental chart)
export const RESTORATION_CLASSES = [
    'Class I',
    'Class II Mesial',
    'Class II Distal',
    'Class II MOD',
    'Class III',
    'Class III Mesial',
    'Class III Distal',
    'Class IV',
    'Class V',
];

// Tooth statuses that can carry a restoration / cavity class
export const RESTORATION_CLASS_STATUSES = ['cavity', 'filled'];

export const VISIT_TYPES = [
    { value: 'checkup', label: 'Checkup', color: 'blue' },
    { value: 'cleaning', label: 'Cleaning', color: 'teal' },
    { value: 'filling', label: 'Filling', color: 'purple' },
    { value: 'extraction', label: 'Extraction', color: 'red' },
    { value: 'root_canal', label: 'Root Canal', color: 'orange' },
    { value: 'crown', label: 'Crown', color: 'amber' },
    { value: 'emergency', label: 'Emergency', color: 'red' },
    { value: 'consultation', label: 'Consultation', color: 'blue' },
    { value: 'whitening', label: 'Whitening', color: 'pink' },
    { value: 'braces', label: 'Braces', color: 'purple' },
    { value: 'dentures', label: 'Dentures', color: 'gray' },
    { value: 'implant', label: 'Implant', color: 'teal' },
    { value: 'other', label: 'Other', color: 'gray' },
];

export const PAYMENT_STATUSES = [
    { value: 'pending', label: 'Pending', class: 'badge-amber' },
    { value: 'paid', label: 'Paid', class: 'badge-green' },
    { value: 'insurance', label: 'Insurance', class: 'badge-blue' },
    { value: 'partial', label: 'Partial', class: 'badge-orange' },
];

export const BRACKET_TYPES = [
    { value: 'metal',         label: 'Metal Braces' },
    { value: 'ceramic',       label: 'Ceramic Braces' },
    { value: 'lingual',       label: 'Lingual Braces' },
    { value: 'clear_aligner', label: 'Clear Aligners' },
    { value: 'other',         label: 'Other' },
];

export const ORTHO_STATUSES = [
    { value: 'active',       label: 'Active',       class: 'badge-green' },
    { value: 'completed',    label: 'Completed',    class: 'badge-blue' },
    { value: 'discontinued', label: 'Discontinued', class: 'badge-red' },
];

export const APPOINTMENT_STATUSES = [
    { value: 'pending',   label: 'Pending'   },
    { value: 'scheduled', label: 'Scheduled' },
    { value: 'completed', label: 'Completed' },
    { value: 'cancelled', label: 'Cancelled' },
    { value: 'no_show',   label: 'No Show'   },
];

export const APPOINTMENT_STATUS_STYLES = {
    // Requested is warning, upcoming is neutral (not amber), done is success.
    pending:   { bg: 'bg-warning-light', border: 'border-warning-line', text: 'text-warning',      dot: 'bg-warning'   },
    scheduled: { bg: 'bg-slate-50',      border: 'border-slate-400',    text: 'text-slate-700',    dot: 'bg-slate-500' },
    completed: { bg: 'bg-success-light', border: 'border-success-line', text: 'text-success',      dot: 'bg-success'   },
    cancelled: { bg: 'bg-slate-50',      border: 'border-slate-200',    text: 'text-slate-500',    dot: 'bg-slate-400' },
    no_show:   { bg: 'bg-danger-light',  border: 'border-danger-line',  text: 'text-danger',       dot: 'bg-danger'    },
};

export const VISIT_TYPE_COLORS = {
    checkup: 'badge-gray', cleaning: 'badge-gray', filling: 'badge-gray',
    extraction: 'badge-gray', root_canal: 'badge-gray', crown: 'badge-gray',
    emergency: 'badge-gray', consultation: 'badge-gray', whitening: 'badge-gray',
    braces: 'badge-gray', dentures: 'badge-gray', implant: 'badge-gray', other: 'badge-gray',
};
