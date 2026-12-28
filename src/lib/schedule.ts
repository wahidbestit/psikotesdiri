export const TIME_SLOTS = ["09:00", "11:00", "13:00", "15:00", "17:00", "19:00"];

export type DayOption = {
  date: string;
  weekday: string;
  day: string;
  month: string;
  isToday: boolean;
  disabled: boolean;
};

function toDateString(date: Date): string {
  const year = date.getFullYear();
  const month = `${date.getMonth() + 1}`.padStart(2, "0");
  const day = `${date.getDate()}`.padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function upcomingDays(count = 14): DayOption[] {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const options: DayOption[] = [];

  for (let index = 0; index < count; index += 1) {
    const date = new Date(today);
    date.setDate(today.getDate() + index);
    const isSunday = date.getDay() === 0;
    options.push({
      date: toDateString(date),
      weekday: new Intl.DateTimeFormat("id-ID", { weekday: "short" }).format(date),
      day: `${date.getDate()}`,
      month: new Intl.DateTimeFormat("id-ID", { month: "short" }).format(date),
      isToday: index === 0,
      disabled: isSunday,
    });
  }

  return options;
}

export function isBookableDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00`);
  if (Number.isNaN(date.getTime())) return false;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const limit = new Date(today);
  limit.setDate(limit.getDate() + 30);
  if (date < today || date > limit) return false;
  return date.getDay() !== 0;
}

export function isValidSlot(time: string): boolean {
  return TIME_SLOTS.includes(time);
}

export function isSlotAvailable(slug: string, date: string, time: string): boolean {
  const seed = `${slug}:${date}:${time}`;
  let hash = 0;
  for (let index = 0; index < seed.length; index += 1) {
    hash = (hash * 31 + seed.charCodeAt(index)) % 997;
  }
  return hash % 5 !== 0;
}
