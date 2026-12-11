import { endOfDay, format, startOfDay } from 'date-fns';

// Inclusive date-range bounds for API filters, in local time.
// Start = 00:00:00.000 of the first day, end = 23:59:59.999 of the last day,
// so records anywhere on either boundary day are included.
const FMT = 'yyyy-MM-dd HH:mm:ss.SSS';

export const rangeStart = (d: Date) => format(startOfDay(d), FMT);
export const rangeEnd = (d: Date) => format(endOfDay(d), FMT);
