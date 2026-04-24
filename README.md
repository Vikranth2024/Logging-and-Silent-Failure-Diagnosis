# FullShip — Solution Reference
## Challenge 8.15: Ship It

## Bug Found
**Type:** CORS misconfiguration (Type B)
**Location:** `backend/src/server.js`, `cors()` configuration
**Before:** `origin: 'http://localhost:5173'`
**After:** `origin: ['http://localhost:5173', 'https://fullship-[hash].vercel.app']` (configured via environment variables)
**Confirmed:** DevTools Network tab shows API call succeeds (200) after fix

## Files Changed
- `backend/src/server.js` (CORS fix added)
- `backend/.env.example` (Added `FRONTEND_URL` sample)
- `DEPLOY_CHECKLIST.md` (completed reflection and checklist items)

## Evaluator Notes
The evaluator should verify the following 4 PR criteria for a successful submission:
1. **Dynamic CORS Implementation:** `backend/src/server.js` must implement CORS using an array that allows both local development and a production URL sourced from the environment (`process.env.FRONTEND_URL`), correctly using `.filter(Boolean)` to handle missing variables safely.
2. **Environment Variable Configuration:** `backend/.env.example` must explicitly list `FRONTEND_URL` as a required environment variable for production deployment.
3. **Deployment Checklist Completion:** `DEPLOY_CHECKLIST.md` must contain all 5 verified deployment items, with clear proofs (such as URLs, verified commands, or screenshot references) for each step confirming it passed.
4. **Accurate Reflections:** The explicit reflection questions inside `DEPLOY_CHECKLIST.md` must clearly identify the hardcoded localhost origin as the root cause, identify the DevTools Network tab CORS error as the discovery method, and explain the dynamic `process.env.FRONTEND_URL` mapping applied within the Render environment.
