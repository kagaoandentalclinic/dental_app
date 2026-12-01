import { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { DAY_NAMES, formatLongDate, formatSlotLabel, parseDateText, toDateText } from '../utils/bookingTime';

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

/**
 * Calendar + time buttons (design system "Date and time picker").
 * Closed and past days show up front and can't be picked; open times are buttons,
 * taken times stay visible but disabled and are read as "taken".
 *
 * slots: [{ value: 'HH:MM', taken: boolean }]
 */
export default function DateTimePicker({
    date,
    onDateChange,
    time,
    onTimeChange,
    slots = [],
    loadingSlots = false,
    isDayClosed = () => false,
    closedLabel = 'clinic closed',
}) {
    const today = useMemo(() => {
        const now = new Date();
        return new Date(now.getFullYear(), now.getMonth(), now.getDate());
    }, []);
    const selected = parseDateText(date);
    const [month, setMonth] = useState(() => {
        const base = selected || today;
        return new Date(base.getFullYear(), base.getMonth(), 1);
    });

    const cells = useMemo(() => {
        const first = new Date(month.getFullYear(), month.getMonth(), 1);
        const daysInMonth = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
        const list = Array.from({ length: first.getDay() }, (_, i) => ({ blank: true, key: `b${i}` }));
        for (let n = 1; n <= daysInMonth; n += 1) {
            const day = new Date(month.getFullYear(), month.getMonth(), n);
            const text = toDateText(day);
            const past = day < today;
            const closed = !past && isDayClosed(text);
            list.push({
                key: text,
                n,
                text,
                disabled: past || closed,
                isToday: day.getTime() === today.getTime(),
                label: `${DAY_NAMES[day.getDay()]}, ${day.toLocaleDateString('en-US', { month: 'long', day: 'numeric' })}${past ? ', past' : closed ? `, ${closedLabel}` : ''}`,
            });
        }
        return list;
    }, [month, today, isDayClosed, closedLabel]);

    const canGoBack = month > new Date(today.getFullYear(), today.getMonth(), 1);
    const monthLabel = month.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
    const morning = slots.filter(s => Number(s.value.split(':')[0]) < 12);
    const afternoon = slots.filter(s => Number(s.value.split(':')[0]) >= 12);
    const openCount = slots.filter(s => !s.taken).length;

    const renderSlots = (list) => (
        <div className="grid grid-cols-3 gap-2">
            {list.map(slot => {
                const isSelected = slot.value === time && !slot.taken;
                return (
                    <button
                        key={slot.value}
                        type="button"
                        disabled={slot.taken}
                        aria-pressed={isSelected}
                        aria-label={`${formatSlotLabel(slot.value)}${slot.taken ? ', taken' : ''}`}
                        onClick={() => onTimeChange(slot.value)}
                        className={`min-h-[44px] rounded-md font-mono text-sm font-medium transition-colors duration-150 ${
                            slot.taken
                                ? 'border border-dashed border-slate-200 bg-slate-50 text-slate-400 line-through cursor-not-allowed'
                                : isSelected
                                    ? 'bg-primary text-white'
                                    : 'border border-slate-200 bg-white text-text-primary hover:border-primary-200 hover:bg-primary-50'
                        }`}
                    >
                        {formatSlotLabel(slot.value)}
                    </button>
                );
            })}
        </div>
    );

    return (
        <div className="flex flex-col gap-4 lg:flex-row">
            <div className="flex-1 min-w-0 rounded-xl border border-slate-200 bg-white p-4">
                <div className="mb-3 flex items-center justify-between gap-2">
                    <h3 className="text-lg font-semibold">Pick a day</h3>
                    <div className="flex items-center gap-1">
                        <button
                            type="button"
                            className="btn-icon"
                            aria-label="Previous month"
                            disabled={!canGoBack}
                            onClick={() => setMonth(m => new Date(m.getFullYear(), m.getMonth() - 1, 1))}
                        >
                            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                        </button>
                        <span className="min-w-[128px] text-center text-base font-semibold" aria-live="polite">{monthLabel}</span>
                        <button
                            type="button"
                            className="btn-icon"
                            aria-label="Next month"
                            onClick={() => setMonth(m => new Date(m.getFullYear(), m.getMonth() + 1, 1))}
                        >
                            <ChevronRight className="h-5 w-5" aria-hidden="true" />
                        </button>
                    </div>
                </div>
                <div className="grid grid-cols-7 gap-1 text-center text-xs font-semibold text-slate-500" aria-hidden="true">
                    {WEEKDAYS.map(d => <span key={d}>{d}</span>)}
                </div>
                <div className="mt-1 grid grid-cols-7 gap-1">
                    {cells.map(cell => {
                        if (cell.blank) return <span key={cell.key} />;
                        const isSelected = cell.text === date;
                        return (
                            <button
                                key={cell.key}
                                type="button"
                                disabled={cell.disabled}
                                aria-pressed={isSelected}
                                aria-label={cell.label}
                                onClick={() => onDateChange(cell.text)}
                                className={`min-h-[44px] rounded-md text-sm font-medium transition-colors duration-150 ${
                                    cell.disabled
                                        ? 'bg-slate-50 text-slate-400 line-through cursor-not-allowed'
                                        : isSelected
                                            ? 'bg-primary text-white font-semibold'
                                            : `border bg-white text-text-primary hover:border-primary-200 hover:bg-primary-50 ${cell.isToday ? 'border-primary font-semibold' : 'border-slate-200'}`
                                }`}
                            >
                                {cell.n}
                            </button>
                        );
                    })}
                </div>
                <div className="mt-3 flex flex-wrap gap-4 text-xs text-slate-500">
                    <span className="inline-flex items-center gap-1.5"><span className="h-3 w-3 rounded-xs bg-primary" aria-hidden="true" />Selected</span>
                    <span className="inline-flex items-center gap-1.5"><span className="h-3 w-3 rounded-xs border border-primary" aria-hidden="true" />Today</span>
                    <span className="inline-flex items-center gap-1.5"><span className="h-3 w-3 rounded-xs bg-slate-50 border border-slate-200" aria-hidden="true" />Closed or past</span>
                </div>
            </div>

            <div className="flex-1 min-w-0 rounded-xl border border-slate-200 bg-white p-4">
                <h3 className="text-lg font-semibold">Pick a time</h3>
                {!date ? (
                    <p className="mt-2 text-base text-slate-500">Choose a day first to see open times.</p>
                ) : loadingSlots ? (
                    <div className="mt-3 grid grid-cols-3 gap-2" aria-label="Loading open times">
                        {Array.from({ length: 9 }, (_, i) => <span key={i} className="skeleton h-11" />)}
                    </div>
                ) : (
                    <div className="mt-1 flex flex-col gap-4">
                        <p className="text-sm text-slate-500">
                            {formatLongDate(date)} · {openCount} of {slots.length} times open · 30 minutes each
                        </p>
                        {morning.length > 0 && (
                            <div className="flex flex-col gap-2">
                                <span className="text-sm font-semibold text-slate-700">Morning</span>
                                {renderSlots(morning)}
                            </div>
                        )}
                        {afternoon.length > 0 && (
                            <div className="flex flex-col gap-2">
                                <span className="text-sm font-semibold text-slate-700">Afternoon</span>
                                {renderSlots(afternoon)}
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}
