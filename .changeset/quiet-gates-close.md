---
"@green2you/server": minor
"@green2you/frontend": patch
---

Security hardening for public endpoints: cryptographically random, hashed password reset tokens; one error message (and equal timing) for unknown emails and wrong passwords; forgot-password responds the same for every email and is rate limited per request; credentials must be strings; constant-time API key check; JWTs pinned to HS256; password hashes and reset tokens removed from API responses; leftover localStorage tokens cleared on load.
