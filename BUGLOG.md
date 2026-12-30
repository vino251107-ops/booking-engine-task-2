# Task 2: Booking Engine Bug Fixes

## Bug log

| # | Complaint(s) | Symptom (what people saw) | Root cause (file, function, why it was wrong) | Fix | Test that proves it |
|---|---|---|---|---|---|
| 1 | C2 | Saturday 11 PM slot was not displayed for Vijay Nagar, even though the venue stays open until midnight on Fridays and Saturdays. | `src/slots.js` — `openHours()`. It used the regular closing time (`23:00`) and ignored the venue's `lateClose` settings. | Updated the closing-time logic to use `lateClose.closes` on the configured days. | `test/slots.test.js`: Saturday includes the 23:00 slot. |
| 2 | C3 | Thursday 5 PM box cricket booking showed ₹800 instead of ₹1,400. | `src/pricing.js` — `priceFor()`. The condition `hour > 17` incorrectly excluded the 17:00 starting hour from peak pricing. | Changed the condition to `hour >= 17` so peak pricing starts at 5 PM. | `test/pricing.test.js`: weekday box cricket uses peak pricing from 17:00. |
| 3 | C5 | A valid Indian mobile number with the `+91` country code was rejected. | `src/phone.js` — `normalisePhone()`. It removed spaces only and did not normalize country codes, hyphens, or a leading zero. | Updated phone normalization to remove spaces and hyphens, handle `+91`, `91`, and `0` prefixes, and validate the resulting 10-digit number. | Phone normalization and invalid-phone tests passed in the final test run. |

## The migration I added

The migration file is `db/migrations/001_create_tables.sql`.

It creates the `holds` and `bookings` tables, including primary keys, a foreign key, validation checks, and indexes for slot and phone lookups.

The indexes help searches, but they do not enforce slot uniqueness. JavaScript-only checks can have race conditions when simultaneous requests arrive, so database-level constraints or transaction-safe checks are needed to prevent double bookings.

## Replay results

- Self-check day 2026-11-28: `fingerprint 98fc236010`
- Proof day 2026-12-05: `fingerprint 97e57d07c7`

**Note:** The self-check replay reported 101 response differences. The three complaint fixes documented above do not resolve every remaining replay issue.

## Test results

- Before fixes: 22 passed, 17 failed (39 tests).
- After fixes: 25 passed, 14 failed (39 tests).
- Three additional tests passed after the fixes.

## One thing I learned

I learned how to trace customer complaints back to their root causes in the code and fix them with targeted changes. I also learned the importance of testing edge cases such as late-night slots, peak-hour pricing, and different Indian phone-number formats.