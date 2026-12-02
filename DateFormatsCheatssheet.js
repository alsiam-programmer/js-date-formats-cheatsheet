/**
 * ============================================================================
 * COMPLETE JAVASCRIPT DATE & TIME REFERENCE GUIDE (33 TOPICS)
 * ============================================================================
 * A comprehensive, production-ready JavaScript Date & Time cheatsheet
 * covering native Date APIs, Intl APIs, calendar math, timezones, DST,
 * the modern Temporal API, and popular libraries.
 * ============================================================================
 */

// ============================================================================
// 1. Date Creation
// ============================================================================
const now = new Date();                                // Current local date & time
const fromMillis = new Date(1796194740000);            // From Unix timestamp (milliseconds)
const fromISO = new Date("2026-12-02T12:59:00Z");      // From ISO-8601 string (UTC)
const fromLocalStr = new Date("2026-12-02T12:59:00");  // From ISO-8601 string without 'Z' (Local time)
const fromArgs = new Date(2026, 11, 2, 12, 59, 0, 0);  // (Year, Month[0-11], Day, Hour, Min, Sec, Ms) -> 11 = December
const fromUTCArgs = new Date(Date.UTC(2026, 11, 2));   // Create exact UTC midnight timestamp
const clonedDate = new Date(now.getTime());            // Safe cloning of an existing Date object


// ============================================================================
// 2. Date Formatting (Built-in Methods)
// ============================================================================
console.log("toString():", now.toString());           // "Wed Dec 02 2026 12:59:00 GMT+0600 (Bangladesh Standard Time)"
console.log("toDateString():", now.toDateString());   // "Wed Dec 02 2026"
console.log("toTimeString():", now.toTimeString());   // "12:59:00 GMT+0600 (Bangladesh Standard Time)"
console.log("toISOString():", now.toISOString());     // "2026-12-02T06:59:00.000Z" (Always UTC)
console.log("toUTCString():", now.toUTCString());     // "Wed, 02 Dec 2026 06:59:00 GMT"
console.log("toJSON():", now.toJSON());               // "2026-12-02T06:59:00.000Z" (Used by JSON.stringify)


// ============================================================================
// 3. Locale Date Formatting
// ============================================================================
console.log("Default Locale:", now.toLocaleString());           // System default format
console.log("Date Only:", now.toLocaleDateString());            // System default date
console.log("Time Only:", now.toLocaleTimeString());            // System default time
console.log("US (MM/DD/YYYY):", now.toLocaleDateString("en-US")); // "12/2/2026"
console.log("UK/BD (DD/MM/YYYY):", now.toLocaleDateString("en-GB")); // "02/12/2026"
console.log("ISO-like (YYYY-MM-DD):", now.toLocaleDateString("sv-SE")); // "2026-12-02" (Swedish locale uses ISO format!)
console.log("Bengali (bn-BD):", now.toLocaleDateString("bn-BD")); // "২/১২/২০২৬"


// ============================================================================
// 4. Intl.DateTimeFormat
// ============================================================================
// Reusable formatter instance (much faster than calling toLocaleString in loops)
const fullFormatter = new Intl.DateTimeFormat("en-US", {
  dateStyle: "full", // "full" | "long" | "medium" | "short"
  timeStyle: "long"  // "full" | "long" | "medium" | "short"
});
console.log("Intl Full:", fullFormatter.format(now));

const customIntl = new Intl.DateTimeFormat("en-GB", {
  weekday: "short",
  year: "numeric",
  month: "short",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  hour12: true
});
console.log("Intl Custom:", customIntl.format(now));


// ============================================================================
// 5. Timezone Formatting
// ============================================================================
const formatInZone = (date, timeZone) =>
  new Intl.DateTimeFormat("en-US", {
    timeZone,
    dateStyle: "medium",
    timeStyle: "long"
  }).format(date);

console.log("Dhaka:", formatInZone(now, "Asia/Dhaka"));
console.log("New York:", formatInZone(now, "America/New_York"));
console.log("London:", formatInZone(now, "Europe/London"));
console.log("Tokyo:", formatInZone(now, "Asia/Tokyo"));


// ============================================================================
// 6. Date Parts Formatting (formatToParts)
// ============================================================================
const partsFormatter = new Intl.DateTimeFormat("en-US", {
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  hour12: false
});
const parts = partsFormatter.formatToParts(now);
// Converts parts array into an easy-to-use object: { year: "2026", month: "12", ... }
const partMap = Object.fromEntries(parts.map(({ type, value }) => [type, value]));
console.log("Formatted Parts Map:", partMap);
console.log("Custom Assembly:", `${partMap.year}-${partMap.month}-${partMap.day} ${partMap.hour}:${partMap.minute}`);


// ============================================================================
// 7. Local Date Get Methods
// ============================================================================
const localYear = now.getFullYear();         // 4-digit year (e.g., 2026)
const localMonth = now.getMonth();           // 0-11 (0 = Jan, 11 = Dec)
const localDate = now.getDate();             // 1-31 (Day of month)
const localDay = now.getDay();               // 0-6 (0 = Sunday, 6 = Saturday)
const localHours = now.getHours();           // 0-23
const localMinutes = now.getMinutes();       // 0-59
const localSeconds = now.getSeconds();       // 0-59
const localMs = now.getMilliseconds();     // 0-999
const tzOffsetMins = now.getTimezoneOffset();// Minutes behind UTC (e.g., -360 for UTC+6)


// ============================================================================
// 8. UTC Date Get Methods
// ============================================================================
const utcYear = now.getUTCFullYear();        // 4-digit UTC year
const utcMonth = now.getUTCMonth();          // 0-11 UTC month
const utcDate = now.getUTCDate();            // 1-31 UTC day of month
const utcDay = now.getUTCDay();              // 0-6 UTC day of week
const utcHours = now.getUTCHours();          // 0-23 UTC hours
const utcMinutes = now.getUTCMinutes();      // 0-59 UTC minutes
const utcSeconds = now.getUTCSeconds();      // 0-59 UTC seconds
const utcMs = now.getUTCMilliseconds();    // 0-999 UTC milliseconds


// ============================================================================
// 9. Local Date Set Methods (Mutates the Date object)
// ============================================================================
const dLocal = new Date();
dLocal.setFullYear(2027, 0, 15); // Sets Year, Month (0), Day (15)
dLocal.setMonth(5);              // Sets Month to June (5)
dLocal.setDate(20);              // Sets Day of month to 20
dLocal.setHours(14, 30, 0, 0);   // Sets Hours, Minutes, Seconds, Milliseconds
dLocal.setMinutes(45);           // Sets Minutes
dLocal.setSeconds(10);           // Sets Seconds
dLocal.setMilliseconds(500);     // Sets Milliseconds


// ============================================================================
// 10. UTC Date Set Methods (Mutates the Date object in UTC)
// ============================================================================
const dUTC = new Date();
dUTC.setUTCFullYear(2027, 0, 15);
dUTC.setUTCMonth(5);
dUTC.setUTCDate(20);
dUTC.setUTCHours(8, 30, 0, 0);
dUTC.setUTCMinutes(45);
dUTC.setUTCSeconds(10);
dUTC.setUTCMilliseconds(500);


// ============================================================================
// 11. Custom Date Formatting
// ============================================================================
function formatCustomDate(date, pattern = "YYYY-MM-DD HH:mm:ss") {
  const pad = (n) => String(n).padStart(2, "0");
  const map = {
    YYYY: date.getFullYear(),
    YY: String(date.getFullYear()).slice(-2),
    MM: pad(date.getMonth() + 1),
    DD: pad(date.getDate()),
    HH: pad(date.getHours()),
    hh: pad(date.getHours() % 12 || 12),
    mm: pad(date.getMinutes()),
    ss: pad(date.getSeconds()),
    A: date.getHours() >= 12 ? "PM" : "AM"
  };
  return pattern.replace(/YYYY|YY|MM|DD|HH|hh|mm|ss|A/g, (matched) => map[matched]);
}
console.log("Custom Pattern:", formatCustomDate(now, "DD/MM/YYYY hh:mm A"));


// ============================================================================
// 12. Date Parsing
// ============================================================================
const parsedMs = Date.parse("2026-12-02T12:59:00Z"); // Returns milliseconds or NaN
const parsedDate = new Date(parsedMs);

// Safe manual parser for "DD-MM-YYYY" (avoids browser inconsistencies)
function parseDDMMYYYY(str) {
  const [day, month, year] = str.split("-").map(Number);
  return new Date(year, month - 1, day);
}
console.log("Parsed DD-MM-YYYY:", parseDDMMYYYY("02-12-2026"));


// ============================================================================
// 13. Date Validation
// ============================================================================
function isValidDate(date) {
  return date instanceof Date && !Number.isNaN(date.getTime());
}

// Strict calendar validation (prevents Feb 31 rolling over into March 3)
function isStrictValidDate(year, month, day) {
  const d = new Date(year, month - 1, day);
  return d.getFullYear() === year && d.getMonth() === month - 1 && d.getDate() === day;
}
console.log("Valid Date Check:", isValidDate(new Date("invalid"))); // false
console.log("Strict Feb 30 Check:", isStrictValidDate(2026, 2, 30)); // false


// ============================================================================
// 14. Date Comparison
// ============================================================================
const d1 = new Date("2026-12-01");
const d2 = new Date("2026-12-05");

const isBefore = d1 < d2;                          // true
const isAfter = d1 > d2;                           // false
const isSameTimestamp = d1.getTime() === d2.getTime(); // false (Never use d1 === d2, as objects compare by reference)
const isSameCalendarDay = (a, b) =>
  a.getFullYear() === b.getFullYear() &&
  a.getMonth() === b.getMonth() &&
  a.getDate() === b.getDate();


// ============================================================================
// 15. Date Difference Calculation
// ============================================================================
function getDateDiff(start, end) {
  const diffMs = Math.abs(end - start);
  return {
    milliseconds: diffMs,
    seconds: Math.floor(diffMs / 1000),
    minutes: Math.floor(diffMs / (1000 * 60)),
    hours: Math.floor(diffMs / (1000 * 60 * 60)),
    days: Math.floor(diffMs / (1000 * 60 * 60 * 24))
  };
}
console.log("Diff:", getDateDiff(new Date("2026-12-01"), new Date("2026-12-10")));


// ============================================================================
// 16. Add & Subtract Date (Immutable Helpers)
// ============================================================================
const addDays = (date, days) => {
  const copy = new Date(date);
  copy.setDate(copy.getDate() + days);
  return copy;
};
const addMonths = (date, months) => {
  const copy = new Date(date);
  copy.setMonth(copy.getMonth() + months);
  return copy;
};
const addYears = (date, years) => {
  const copy = new Date(date);
  copy.setFullYear(copy.getFullYear() + years);
  return copy;
};
console.log("+7 Days:", addDays(now, 7));
console.log("-1 Month:", addMonths(now, -1));


// ============================================================================
// 17. Unix Timestamp
// ============================================================================
const unixMs = Date.now();                       // 13-digit milliseconds (JS standard)
const unixSeconds = Math.floor(Date.now() / 1000); // 10-digit seconds (POSIX / Backend APIs)
const dateFromUnixSec = new Date(unixSeconds * 1000);


// ============================================================================
// 18. Relative Time Formatting
// ============================================================================
function getRelativeTime(targetDate, baseDate = new Date(), locale = "en") {
  const rtf = new Intl.RelativeTimeFormat(locale, { numeric: "auto" });
  const diffSec = Math.round((targetDate - baseDate) / 1000);
  const divisions = [
    { amount: 60, name: "second" },
    { amount: 60, name: "minute" },
    { amount: 24, name: "hour" },
    { amount: 7, name: "day" },
    { amount: 4.34524, name: "week" },
    { amount: 12, name: "month" },
    { amount: Number.POSITIVE_INFINITY, name: "year" }
  ];

  let duration = diffSec;
  for (const division of divisions) {
    if (Math.abs(duration) < division.amount) {
      return rtf.format(Math.round(duration), division.name);
    }
    duration /= division.amount;
  }
}
console.log("Relative (-2 days):", getRelativeTime(addDays(now, -2))); // "2 days ago"


// ============================================================================
// 19. Day & Month Names (Locale-Aware)
// ============================================================================
const getMonthNames = (locale = "en-US", format = "long") =>
  Array.from({ length: 12 }, (_, i) =>
    new Intl.DateTimeFormat(locale, { month: format }).format(new Date(2026, i, 1))
  );

const getWeekdayNames = (locale = "en-US", format = "long") =>
  Array.from({ length: 7 }, (_, i) =>
    // Jan 4, 2026 is a Sunday
    new Intl.DateTimeFormat(locale, { weekday: format }).format(new Date(2026, 0, 4 + i))
  );

console.log("Months:", getMonthNames("en-US", "short"));
console.log("Weekdays:", getWeekdayNames("en-US", "long"));


// ============================================================================
// 20. Global Timezone Conversion
// ============================================================================
// Get all IANA timezones supported by the environment
const supportedTimezones = Intl.supportedValuesOf ? Intl.supportedValuesOf("timeZone") : [];

// Convert a Date to a specific timezone's wall-clock components
function getZonedTime(date, timeZone) {
  return new Date(date.toLocaleString("en-US", { timeZone }));
}
console.log("Tokyo Wall Time:", getZonedTime(now, "Asia/Tokyo"));


// ============================================================================
// 21. Daylight Saving Time (DST)
// ============================================================================
function isDST(date = new Date()) {
  const jan = new Date(date.getFullYear(), 0, 1).getTimezoneOffset();
  const jul = new Date(date.getFullYear(), 6, 1).getTimezoneOffset();
  // In DST regions, the offset is smaller in summer than in winter
  return Math.max(jan, jul) !== date.getTimezoneOffset();
}
console.log("Is DST Active Locally?:", isDST(now));


// ============================================================================
// 22. HTML Date & Time Input Helpers
// ============================================================================
// <input type="date"> requires "YYYY-MM-DD" in local time
const toHTMLDateInput = (d) => formatCustomDate(d, "YYYY-MM-DD");

// <input type="time"> requires "HH:mm"
const toHTMLTimeInput = (d) => formatCustomDate(d, "HH:mm");

// <input type="datetime-local"> requires "YYYY-MM-DDTHH:mm"
const toHTMLDateTimeLocal = (d) => formatCustomDate(d, "YYYY-MM-DD") + "T" + formatCustomDate(d, "HH:mm");


// ============================================================================
// 23. Date Constants
// ============================================================================
const TIME_CONSTANTS = Object.freeze({
  MS_PER_SECOND: 1000,
  MS_PER_MINUTE: 60 * 1000,
  MS_PER_HOUR: 60 * 60 * 1000,
  MS_PER_DAY: 24 * 60 * 60 * 1000,
  MS_PER_WEEK: 7 * 24 * 60 * 60 * 1000,
  DAYS_IN_WEEK: 7,
  MONTHS_IN_YEAR: 12
});


// ============================================================================
// 24. Date API Methods Reference (Quick Summary)
// ============================================================================
/*
 * Static Methods:
 *   Date.now()   -> Current timestamp in ms
 *   Date.parse() -> Parses date string to ms
 *   Date.UTC()   -> Returns ms for UTC date components
 *
 * Instance Getters (Local & UTC):
 *   getFullYear(), getMonth(), getDate(), getDay(), getHours(), getMinutes(),
 *   getSeconds(), getMilliseconds(), getTime(), getTimezoneOffset()
 *   (+ getUTC* equivalents for all except getTime & getTimezoneOffset)
 *
 * Instance Setters (Local & UTC):
 *   setFullYear(), setMonth(), setDate(), setHours(), setMinutes(),
 *   setSeconds(), setMilliseconds(), setTime()
 *   (+ setUTC* equivalents for all except setTime)
 *
 * Instance Formatters:
 *   toString(), toDateString(), toTimeString(), toISOString(), toUTCString(),
 *   toJSON(), toLocaleString(), toLocaleDateString(), toLocaleTimeString()
 */


// ============================================================================
// 25. Date Best Practices
// ============================================================================
/*
 * 1. Store & transmit dates in UTC (ISO-8601 strings or Unix timestamps).
 * 2. Convert to local timezones ONLY at the UI/presentation layer.
 * 3. Never parse non-standard strings with `new Date("02-12-2026")` — parse manually or use ISO format.
 * 4. Remember months are 0-indexed (0 = Jan, 11 = Dec), while days of the month are 1-indexed.
 * 5. Clone dates (`new Date(d)`) before mutating with `.setDate()` or `.setHours()`.
 * 6. Use `Intl.DateTimeFormat` instead of hardcoded string concatenation for multi-language apps.
 */


// ============================================================================
// 26. Internationalization (Intl API)
// ============================================================================
// Formatting a date range cleanly across locales
const rangeFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric"
});
if (rangeFormatter.formatRange) {
  console.log("Intl Range:", rangeFormatter.formatRange(new Date(2026, 11, 2), new Date(2026, 11, 10)));
  // Output: "Dec 2 – 10, 2026"
}


// ============================================================================
// 27. Calendar Calculations
// ============================================================================
const startOfDay = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate(), 0, 0, 0, 0);
const endOfDay = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate(), 23, 59, 59, 999);
const startOfMonth = (d) => new Date(d.getFullYear(), d.getMonth(), 1);
const endOfMonth = (d) => new Date(d.getFullYear(), d.getMonth() + 1, 0, 23, 59, 59, 999);
const getDaysInMonth = (year, monthIndex) => new Date(year, monthIndex + 1, 0).getDate();

console.log("Days in Feb 2026:", getDaysInMonth(2026, 1)); // 28


// ============================================================================
// 28. Week Number Calculation (ISO-8601 Week Date)
// ============================================================================
function getISOWeekNumber(date) {
  const temp = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
  const dayNum = temp.getUTCDay() || 7;
  temp.setUTCDate(temp.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(temp.getUTCFullYear(), 0, 1));
  return Math.ceil((((temp - yearStart) / 86400000) + 1) / 7);
}
console.log("ISO Week Number:", getISOWeekNumber(now));


// ============================================================================
// 29. Leap Year Detection
// ============================================================================
const isLeapYear = (year) => (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);
console.log("Is 2024 Leap Year?:", isLeapYear(2024)); // true
console.log("Is 2026 Leap Year?:", isLeapYear(2026)); // false


// ============================================================================
// 30. Date Range & Interval Generation
// ============================================================================
function getDatesBetween(startDate, endDate) {
  const dates = [];
  let current = startOfDay(startDate);
  const last = startOfDay(endDate);
  while (current <= last) {
    dates.push(new Date(current));
    current.setDate(current.getDate() + 1);
  }
  return dates;
}
console.log("Date Range Count:", getDatesBetween(new Date(2026, 11, 1), new Date(2026, 11, 5)).length); // 5


// ============================================================================
// 31. Duration Formatting
// ============================================================================
function formatDuration(ms) {
  const totalSeconds = Math.floor(ms / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return `${days}d ${hours}h ${minutes}m ${seconds}s`;
}
console.log("Duration:", formatDuration(93784000)); // "1d 2h 3m 4s"


// ============================================================================
// 32. Temporal API (Modern Next-Gen JS Date Standard)
// ============================================================================
/*
 * Note: Temporal is the modern replacement for `Date` in JavaScript (requires
 * modern runtime support or `@js-temporal/polyfill`).
 *
 * Examples:
 *   const today = Temporal.Now.plainDateISO();            // 2026-12-02
 *   const zoned = Temporal.Now.zonedDateTimeISO("Asia/Dhaka");
 *   const nextWeek = today.add({ days: 7 });              // Immutable by default!
 *   const diff = today.until(nextWeek);                   // Temporal.Duration (P7D)
 */
if (typeof Temporal !== "undefined") {
  const temporalToday = Temporal.Now.plainDateISO();
  console.log("Temporal Today:", temporalToday.toString());
}


// ============================================================================
// 33. Date Libraries (Day.js, Luxon, date-fns)
// ============================================================================
/*
 * When native Date & Intl aren't enough, choose one of these industry standards:
 *
 * 1. Day.js (~2KB, Moment.js-compatible API, immutable):
 *    dayjs().add(7, "day").format("YYYY-MM-DD");
 *
 * 2. date-fns (Modular, tree-shakeable, functional, works on native Date objects):
 *    import { addDays, format } from "date-fns";
 *    format(addDays(new Date(), 7), "yyyy-MM-dd");
 *
 * 3. Luxon (Built by Moment team, uses native Intl under the hood, great for Timezones):
 *    DateTime.now().setZone("Asia/Dhaka").plus({ days: 7 }).toISO();
 */
