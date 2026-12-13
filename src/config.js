// Single switch for the whole app.
//
// The team backend (https://backend-gules-six-47.vercel.app/api) has been
// offline since December 2026 - every endpoint answers HTTP 500. Until it is
// back, the storefront runs on sample data that ships with the repo, and every
// page says so. Set DEMO_MODE to false (and check API_BASE_URL) when a working
// API exists again and the app will talk to it exactly as before.
export const DEMO_MODE = true;

export const API_BASE_URL = "https://backend-gules-six-47.vercel.app/api";

// Shown on the login page and in the README. These accounts exist only in the
// visitor's browser (localStorage) - there is no server behind them.
export const DEMO_ACCOUNTS = [
  { email: "shopper@exclusive.demo", password: "demo1234", role: "USER" },
  { email: "admin@exclusive.demo", password: "demo1234", role: "ADMIN" },
];
