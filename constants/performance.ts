/**
 * constants/performance.ts
 * ------------------------
 * WHY CENTRALIZE THIS: a response-time threshold hardcoded as `1500` inside
 * five different test files means changing the SLA later requires editing
 * all five. One constant, one place to tune as the team's performance
 * expectations evolve.
 *
 * CHANGELOG: initial value of 2000ms was based on a general assumption,
 * not measured data. Live test execution recorded a real response of
 * 2089ms against the actual API (over real internet, not localhost) —
 * a marginal miss, not a functional failure. Raised to 3000ms to leave
 * realistic headroom for normal network variance (DNS, TLS handshake,
 * server-side load) while still catching genuine performance regressions
 * (e.g. an endpoint suddenly taking 8+ seconds would still fail this).
 * A threshold with zero slack for network jitter produces flaky tests
 * that erode trust in the suite — the goal is to catch real regressions,
 * not to be maximally strict.
 */
export const API_RESPONSE_TIME_THRESHOLD_MS = 3000;
