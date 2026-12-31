export type LanguageCode = 'id' | 'en';
export type ThemeMode = 'day' | 'night';

export const WHATSAPP_DISPLAY = '081401610376';
export const WHATSAPP_E164 = '6281401610376';

export interface JakartaTimeInfo {
  hours: number;
  minutes: number;
  seconds: number;
  formattedTime: string;
  formattedDate: string;
  isNightInJakarta: boolean;
  periodLabel: string;
  timezoneLabel: string;
}

const JAKARTA_OFFSET_MS = 7 * 60 * 60 * 1000;

const MONTHS_ID = [
  'Januari',
  'Februari',
  'Maret',
  'April',
  'Mei',
  'Juni',
  'Juli',
  'Agustus',
  'September',
  'Oktober',
  'November',
  'Desember',
];

const MONTHS_EN = [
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

const DAYS_ID = [
  'Minggu',
  'Senin',
  'Selasa',
  'Rabu',
  'Kamis',
  'Jumat',
  'Sabtu',
];

const DAYS_EN = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
];

function pad2(value: number): string {
  return String(value).padStart(2, '0');
}

export function getJakartaTimeInfo(
  now: Date = new Date(),
  lang: LanguageCode = 'id'
): JakartaTimeInfo {
  const jakartaDate = new Date(now.getTime() + JAKARTA_OFFSET_MS);
  const hours = jakartaDate.getUTCHours();
  const minutes = jakartaDate.getUTCMinutes();
  const seconds = jakartaDate.getUTCSeconds();
  const dayOfWeek = jakartaDate.getUTCDay();
  const dayOfMonth = jakartaDate.getUTCDate();
  const monthIndex = jakartaDate.getUTCMonth();
  const year = jakartaDate.getUTCFullYear();

  const isNightInJakarta = hours >= 18 || hours < 6;
  const formattedTime = `${pad2(hours)}:${pad2(minutes)}:${pad2(seconds)}`;

  const dayName = lang === 'id' ? DAYS_ID[dayOfWeek] : DAYS_EN[dayOfWeek];
  const monthName = lang === 'id' ? MONTHS_ID[monthIndex] : MONTHS_EN[monthIndex];
  const formattedDate =
    lang === 'id'
      ? `${dayName}, ${dayOfMonth} ${monthName} ${year}`
      : `${dayName}, ${monthName} ${dayOfMonth}, ${year}`;

  const periodLabel =
    lang === 'id'
      ? isNightInJakarta
        ? 'Edisi Malam · Siap Panggil 24 Jam'
        : 'Edisi Siang · Siap Panggil 24 Jam'
      : isNightInJakarta
        ? 'Night Edition · 24-Hour Dispatch'
        : 'Day Edition · 24-Hour Dispatch';

  return {
    hours,
    minutes,
    seconds,
    formattedTime,
    formattedDate,
    isNightInJakarta,
    periodLabel,
    timezoneLabel: 'GMT+7 JAKARTA (WIB)',
  };
}

export function buildWhatsAppUrl(
  message: string,
  phone: string = WHATSAPP_E164
): string {
  const sanitized = phone.replace(/[^0-9]/g, '');
  const normalized = sanitized.startsWith('0')
    ? `62${sanitized.slice(1)}`
    : sanitized;
  return `https://wa.me/${normalized}?text=${encodeURIComponent(message)}`;
}
