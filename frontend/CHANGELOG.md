# @green2you/frontend

## 1.2.0

### Minor Changes

- a707272: Moved login sessions from a localStorage token to an httpOnly cookie. Added GET /api/users/me and POST /api/users/logout. Bearer tokens are still accepted for API clients.

### Patch Changes

- a707272: Security hardening for public endpoints: cryptographically random, hashed password reset tokens; one error message (and equal timing) for unknown emails and wrong passwords; forgot-password responds the same for every email and is rate limited per request; credentials must be strings; constant-time API key check; JWTs pinned to HS256; password hashes and reset tokens removed from API responses; leftover localStorage tokens cleared on load.

## 1.1.0

### Minor Changes

- b40ca2c: Security dependency updates and Node 24 upgrade: mongoose 9, nodemailer 10, bcrypt 6, react-router-dom 7, express 4.22, plus transitive fixes and react-scripts overrides. Engines moved from Node 22.12.0 to 24.x.
- d629bf4: Added frontend test configs and first test for toggle switch

## 1.0.1

### Patch Changes

- 69fb9a9: Removed frontend console logs
