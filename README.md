# JavaScript Date & Time Complete Guide (33 Topics)

A structured reference guide and code cheatsheet covering native JavaScript `Date`, `Intl` internationalization APIs, timezone and DST handling, calendar math, the modern `Temporal` API, and popular date libraries.

## Reference File

- `js-date-complete-guide-33-topics.js` — Runnable examples and helper utilities organized across all 33 topics.

## Topics Covered

1. **Date Creation** — Creating instances from current time, timestamps, ISO strings, numeric arguments, UTC arguments, and safe clones.
2. **Date Formatting** — Built-in string outputs (`toString`, `toDateString`, `toTimeString`, `toISOString`, `toUTCString`, `toJSON`).
3. **Locale Date Formatting** — Formatting with `toLocaleString`, `toLocaleDateString`, and `toLocaleTimeString` across locales (`en-US`, `en-GB`, `sv-SE`, `bn-BD`).
4. **Intl.DateTimeFormat** — Reusable formatter instances with `dateStyle`, `timeStyle`, and custom field options.
5. **Timezone Formatting** — Rendering dates in specific IANA timezones (`Asia/Dhaka`, `America/New_York`, `Europe/London`, `Asia/Tokyo`).
6. **Date Parts Formatting (`formatToParts`)** — Extracting structured date/time tokens and assembling custom strings.
7. **Local Date Get Methods** — Reading local year, month (`0–11`), day of month, day of week, hours, minutes, seconds, milliseconds, and timezone offset.
8. **UTC Date Get Methods** — Reading UTC equivalents (`getUTCFullYear`, `getUTCMonth`, `getUTCHours`, etc.).
9. **Local Date Set Methods** — Mutating local date and time components.
10. **UTC Date Set Methods** — Mutating UTC date and time components.
11. **Custom Date Formatting** — Token-based formatting (`YYYY`, `YY`, `MM`, `DD`, `HH`, `hh`, `mm`, `ss`, `A`) with zero-padding.
12. **Date Parsing** — Using `Date.parse()` and writing safe custom parsers for formats like `DD-MM-YYYY`.
13. **Date Validation** — Checking for valid `Date` instances and enforcing strict calendar rules (such as rejecting `Feb 30`).
14. **Date Comparison** — Comparing timestamps and checking calendar-day equality.
15. **Date Difference Calculation** — Computing differences in milliseconds, seconds, minutes, hours, and days.
16. **Add & Subtract Date** — Immutable helpers for adding or subtracting days, months, and years.
17. **Unix Timestamp** — Working with millisecond (`Date.now()`) and second-level Unix timestamps.
18. **Relative Time Formatting** — Human-friendly relative expressions (`"2 days ago"`, `"in 2 hours"`) via `Intl.RelativeTimeFormat`.
19. **Day & Month Names** — Generating localized month and weekday lists with `Intl.DateTimeFormat`.
20. **Global Timezone Conversion** — Listing supported IANA timezones and converting wall-clock representations.
21. **Daylight Saving Time (DST)** — Detecting whether DST is active for a given date and timezone.
22. **HTML Date & Time Input** — Formatting values for `<input type="date">`, `<input type="time">`, and `<input type="datetime-local">`.
23. **Date Constants** — Shared constants for milliseconds per second, minute, hour, day, and week.
24. **Date API Methods Reference** — Quick overview of static methods, getters, setters, and formatters.
25. **Date Best Practices** — Storing UTC, avoiding ambiguous string parsing, handling 0-indexed months, and cloning before mutation.
26. **Internationalization (`Intl` API)** — Formatting date ranges cleanly with `Intl.DateTimeFormat.prototype.formatRange`.
27. **Calendar Calculations** — Start/end of day, start/end of month, and days in a given month.
28. **Week Number Calculation** — Computing ISO-8601 week numbers.
29. **Leap Year Detection** — Checking whether a year is a leap year.
30. **Date Range & Interval** — Generating an array of dates between a start and end date.
31. **Duration Formatting** — Converting elapsed milliseconds into `Xd Yh Zm Ws` strings.
32. **Temporal API** — Overview and usage examples of JavaScript's modern `Temporal` API.
33. **Date Libraries (Day.js, Luxon, date-fns)** — Quick comparison and examples for lightweight and timezone-rich libraries.

## Quick Run

```bash
node DateFormatsCheatssheet.js
```
