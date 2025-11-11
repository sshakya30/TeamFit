import {
  format,
  formatDistance,
  
  parseISO,
  isToday,
  isTomorrow,
  isYesterday,
  isThisWeek,
  
  isThisYear,
  
  
  startOfWeek,
  endOfWeek,
  startOfMonth,
  endOfMonth,
  addDays,
  
  
  subDays,
  
  
  differenceInDays,
  differenceInHours,
  differenceInMinutes,
  isBefore,
  isAfter,
  isSameDay,
  isWithinInterval,
  set,
} from 'date-fns';

import { DATE_FORMAT, DATE_TIME_FORMAT, TIME_FORMAT, ISO_DATE_FORMAT } from './constants';

// Format date to readable string
export function formatDate(date: string | Date, formatStr: string = DATE_FORMAT): string {
  try {
    const dateObj = typeof date === 'string' ? parseISO(date) : date;
    return format(dateObj, formatStr);
  } catch (error) {
    console.error('Date formatting error:', error);
    return '';
  }
}

// Format date with time
export function formatDateTime(date: string | Date): string {
  return formatDate(date, DATE_TIME_FORMAT);
}

// Format time only
export function formatTime(date: string | Date): string {
  return formatDate(date, TIME_FORMAT);
}

// Format to ISO date string
export function formatISODate(date: Date): string {
  return format(date, ISO_DATE_FORMAT);
}

// Get relative time (e.g., "2 hours ago", "in 3 days")
export function getRelativeTime(date: string | Date): string {
  try {
    const dateObj = typeof date === 'string' ? parseISO(date) : date;
    return formatDistance(dateObj, new Date(), { addSuffix: true });
  } catch (error) {
    console.error('Relative time error:', error);
    return '';
  }
}

// Get friendly relative date (e.g., "Today at 3:00 PM", "Yesterday at 10:00 AM")
export function getFriendlyDate(date: string | Date): string {
  try {
    const dateObj = typeof date === 'string' ? parseISO(date) : date;

    if (isToday(dateObj)) {
      return `Today at ${formatTime(dateObj)}`;
    }

    if (isTomorrow(dateObj)) {
      return `Tomorrow at ${formatTime(dateObj)}`;
    }

    if (isYesterday(dateObj)) {
      return `Yesterday at ${formatTime(dateObj)}`;
    }

    if (isThisWeek(dateObj)) {
      return format(dateObj, "EEEE 'at' h:mm a");
    }

    if (isThisYear(dateObj)) {
      return format(dateObj, "MMM d 'at' h:mm a");
    }

    return formatDateTime(dateObj);
  } catch (error) {
    console.error('Friendly date error:', error);
    return '';
  }
}

// Get calendar display (e.g., "Today", "Tomorrow", or "Nov 15")
export function getCalendarDate(date: string | Date): string {
  try {
    const dateObj = typeof date === 'string' ? parseISO(date) : date;

    if (isToday(dateObj)) return 'Today';
    if (isTomorrow(dateObj)) return 'Tomorrow';
    if (isYesterday(dateObj)) return 'Yesterday';

    if (isThisYear(dateObj)) {
      return format(dateObj, 'MMM d');
    }

    return format(dateObj, 'MMM d, yyyy');
  } catch (error) {
    console.error('Calendar date error:', error);
    return '';
  }
}

// Check if date is in the past
export function isDateInPast(date: string | Date): boolean {
  const dateObj = typeof date === 'string' ? parseISO(date) : date;
  return isBefore(dateObj, new Date());
}

// Check if date is in the future
export function isDateInFuture(date: string | Date): boolean {
  const dateObj = typeof date === 'string' ? parseISO(date) : date;
  return isAfter(dateObj, new Date());
}

// Get days until/since date
export function getDaysUntil(date: string | Date): number {
  const dateObj = typeof date === 'string' ? parseISO(date) : date;
  return differenceInDays(dateObj, new Date());
}

// Get hours until/since date
export function getHoursUntil(date: string | Date): number {
  const dateObj = typeof date === 'string' ? parseISO(date) : date;
  return differenceInHours(dateObj, new Date());
}

// Get minutes until/since date
export function getMinutesUntil(date: string | Date): number {
  const dateObj = typeof date === 'string' ? parseISO(date) : date;
  return differenceInMinutes(dateObj, new Date());
}

// Get time remaining (human-readable)
export function getTimeRemaining(date: string | Date): string {
  const minutes = getMinutesUntil(date);

  if (minutes < 0) return 'Past due';
  if (minutes === 0) return 'Now';
  if (minutes < 60) return `${minutes} min`;

  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ${minutes % 60}m`;

  const days = Math.floor(hours / 24);
  return `${days} ${days === 1 ? 'day' : 'days'}`;
}

// Get date range for current week
export function getCurrentWeekRange(): { start: Date; end: Date } {
  const now = new Date();
  return {
    start: startOfWeek(now),
    end: endOfWeek(now),
  };
}

// Get date range for current month
export function getCurrentMonthRange(): { start: Date; end: Date } {
  const now = new Date();
  return {
    start: startOfMonth(now),
    end: endOfMonth(now),
  };
}

// Check if date is within range
export function isDateInRange(
  date: string | Date,
  start: string | Date,
  end: string | Date
): boolean {
  const dateObj = typeof date === 'string' ? parseISO(date) : date;
  const startObj = typeof start === 'string' ? parseISO(start) : start;
  const endObj = typeof end === 'string' ? parseISO(end) : end;

  return isWithinInterval(dateObj, { start: startObj, end: endObj });
}

// Combine date and time strings
export function combineDateAndTime(date: string, time: string): Date {
  const [hours, minutes] = time.split(':').map(Number);
  const dateObj = parseISO(date);
  return set(dateObj, { hours, minutes, seconds: 0, milliseconds: 0 });
}

// Get available time slots for a day
export function generateTimeSlots(
  startHour: number = 9,
  endHour: number = 18,
  intervalMinutes: number = 30
): string[] {
  const slots: string[] = [];

  for (let hour = startHour; hour < endHour; hour++) {
    for (let minute = 0; minute < 60; minute += intervalMinutes) {
      const time = `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
      slots.push(time);
    }
  }

  return slots;
}

// Get month name
export function getMonthName(monthIndex: number): string {
  const months = [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December',
  ];
  return months[monthIndex] || '';
}

// Get day name
export function getDayName(dayIndex: number): string {
  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  return days[dayIndex] || '';
}

// Get days in month
export function getDaysInMonth(year: number, month: number): number {
  return new Date(year, month + 1, 0).getDate();
}

// Get calendar grid for month (including prev/next month days)
export function getCalendarGrid(year: number, month: number): Date[] {
  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);

  const days: Date[] = [];

  // Add days from previous month
  const firstDayOfWeek = firstDay.getDay();
  for (let i = firstDayOfWeek - 1; i >= 0; i--) {
    days.push(subDays(firstDay, i + 1));
  }

  // Add days of current month
  for (let i = 1; i <= lastDay.getDate(); i++) {
    days.push(new Date(year, month, i));
  }

  // Add days from next month to complete the grid
  const lastDayOfWeek = lastDay.getDay();
  for (let i = 1; i < 7 - lastDayOfWeek; i++) {
    days.push(addDays(lastDay, i));
  }

  return days;
}

// Format timezone offset
export function getTimezoneOffset(_timezone?: string): string {
  const date = new Date();
  const offset = -date.getTimezoneOffset() / 60;
  const sign = offset >= 0 ? '+' : '-';
  const hours = Math.abs(offset);
  return `GMT${sign}${hours}`;
}

// Check if two dates are the same day
export function isSameDayAs(date1: string | Date, date2: string | Date): boolean {
  const d1 = typeof date1 === 'string' ? parseISO(date1) : date1;
  const d2 = typeof date2 === 'string' ? parseISO(date2) : date2;
  return isSameDay(d1, d2);
}

// Get business days between dates (excluding weekends)
export function getBusinessDays(start: Date, end: Date): number {
  let count = 0;
  let current = new Date(start);

  while (current <= end) {
    const day = current.getDay();
    if (day !== 0 && day !== 6) {
      // Not Sunday or Saturday
      count++;
    }
    current = addDays(current, 1);
  }

  return count;
}

// Add business days to a date
export function addBusinessDays(date: Date, days: number): Date {
  let result = new Date(date);
  let added = 0;

  while (added < days) {
    result = addDays(result, 1);
    const day = result.getDay();
    if (day !== 0 && day !== 6) {
      added++;
    }
  }

  return result;
}
