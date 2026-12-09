---
"@green2you/server": minor
"@green2you/frontend": minor
---

Moved login sessions from a localStorage token to an httpOnly cookie. Added GET /api/users/me and POST /api/users/logout. Bearer tokens are still accepted for API clients.
