# Button Counter App

This is a simple React + Next.js app that displays a reusable Button Counter component. The counter lets users increase, decrease, or reset a number, and they can also change the step value to count faster or slower.

---

## How to Run Locally

Make sure you have Node.js installed. Then, in the project folder, run:

```bash
npm install
npm run dev

## To create a production build:

npm run build
npm start

## Features

- Reusable `<Counter />` component
- Buttons to **increment**, **decrement**, and **reset** the count
- A step input to control how much each click adds/subtracts
- Props for `initialCount` and `initialStep`
- Accessibility:
  - Count updates are announced with `aria-live`
  - All inputs have proper labels
- Decrement button is disabled if the result would be less than zero
- Two examples of the counter are shown: one with default values, one with custom values

## Known Issues / Limitations

- Count does not persist after refresh
- Basic styling only (no CSS framework used)
- No unit tests