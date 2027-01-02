# Task 2: Booking Engine Bug Fixes

## Project Overview

This project is a booking engine for Khelbaadi Turfs, built as part of a Full Stack Development Internship task.

The application allows users to view available sports slots, check pricing, and manage bookings.

## Technologies Used

- JavaScript
- Node.js
- HTML
- CSS
- SQLite
- Node.js Test Runner

## Bug Fixes Completed

### 1. Saturday Late-Night Slot
- Fixed the missing 11 PM booking slot.
- Updated venue closing-hour handling.

### 2. Peak-Hour Pricing
- Fixed incorrect weekday peak-hour pricing.
- Peak pricing now starts at 5 PM.

### 3. Indian Phone Number Validation
- Fixed phone number validation for +91 numbers.
- Supports different Indian mobile number formats.

### Additional Fixes
- Corrected expired hold availability.
- Fixed booking confirmation and retry handling.
- Corrected special-date surcharge calculations.
- Improved rupee and time formatting.

## Testing

All automated tests passed successfully.

**Test Results:**
- Total tests: 39
- Passed: 39
- Failed: 0

## How to Run Locally

1. Clone the repository:

```bash
git clone https://github.com/vino251107-ops/booking-engine-task-2.git
```

2. Open the project folder:

```bash
cd booking-engine-task-2
```

3. Navigate to the starter folder if needed.

4. Run the tests:

```bash
npm test
```

5. Start the demo:

```bash
npm run demo
```

6. Open in your browser:

```text
http://localhost:3000
```

## Repository

[GitHub Repository](https://github.com/vino251107-ops/booking-engine-task-2)

---

**Internship Task:** Full Stack Development – Task 2  
**Project:** Booking Engine Bug Fixes  
**Status:** Completed
