# @green2you/server

## 1.6.0

### Minor Changes

- a707272: Moved login sessions from a localStorage token to an httpOnly cookie. Added GET /api/users/me and POST /api/users/logout. Bearer tokens are still accepted for API clients.
- a707272: Security hardening for public endpoints: cryptographically random, hashed password reset tokens; one error message (and equal timing) for unknown emails and wrong passwords; forgot-password responds the same for every email and is rate limited per request; credentials must be strings; constant-time API key check; JWTs pinned to HS256; password hashes and reset tokens removed from API responses; leftover localStorage tokens cleared on load.

## 1.5.0

### Minor Changes

- b40ca2c: Security dependency updates and Node 24 upgrade: mongoose 9, nodemailer 10, bcrypt 6, react-router-dom 7, express 4.22, plus transitive fixes and react-scripts overrides. Engines moved from Node 22.12.0 to 24.x.

### Patch Changes

- d629bf4: Cleaned up unused test constants
- 7e4a789: Updated 200 status codes to match 200 for GETs and 201 for POSTs

## 1.4.0

### Minor Changes

- e2acb6d: Removed axios request for printing statements

## 1.3.0

### Minor Changes

- 483f457: Added logic to only see email logs sent by logged in user

## 1.2.1

### Patch Changes

- 3c4d06e: Added unit tests for backend utils and balance controller. Also updated server error response.
- 7fcb24d: Added JSON size limit

## 1.2.0

### Minor Changes

- 8728b29: Added Mongo Sanitize

## 1.1.0

### Minor Changes

- b0afdd3: Added rate limiting and trusting proxy logic
- 395832b: Added Helmet for security headers
- af74a0d: Adding CORS
