
// Slot prices in paise. booking-rules.md section 2.
import { readFile } from 'node:fs/promises';
import { weekdayOf } from './ist.js';

const BASE_PAISE = {
  box_cricket: {
    offPeak: 80000,
    peak: 140000,
    late: 100000,
  },
  football_5: {
    offPeak: 100000,
    peak: 160000,
    late: 100000,
  },
};

const SPECIAL_DATES_FILE = new URL(
  '../data/special-dates.json',
  import.meta.url
);

// Read the special dates from JSON.
async function loadSpecialDates() {
  return JSON.parse(await readFile(SPECIAL_DATES_FILE, 'utf8'));
}

/** Price in paise of the one-hour slot starting at `hour` (IST) on `date`. */
export async function priceFor(pitch, date, hour) {
  const table = BASE_PAISE[pitch.sport];

  let price = table.offPeak;

  // Peak pricing starts at 17:00.
  if (hour >= 17) {
    price = table.peak;
  }

  // Late pricing starts at 23:00.
  if (hour >= 23) {
    price = table.late;
  }

  const special = await loadSpecialDates();
  const day = weekdayOf(date);

  // Check the date inside each special-date object.
  const isSpecialDate = special.dates.some(
    (item) => item.date === date
  );

  // Add surcharge once for weekends or special dates.
  if (day === 'Sat' || day === 'Sun' || isSpecialDate) {
    price += special.surchargePaise;
  }

  return price;
}
