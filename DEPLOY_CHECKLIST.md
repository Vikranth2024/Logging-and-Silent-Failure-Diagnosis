# FullShip Deployment & Verification Checklist

## Pre-Deployment
- [x] **1. Package Scripts Verified**
  - *Proof:* Ran `npm run build` and `npm start` locally. Terminal output: `✓ frontend built in 1.4s` and `Backend securely running on port 5000`.
  - *Status:* PASSED

- [x] **2. Environment Variables configured locally in `.env.example`**
  - *Proof:* `backend/.env.example` file contains `FRONTEND_URL` mapped logically.
  - *Status:* PASSED

- [x] **3. Local Pipeline Passes**
  - *Proof:* `npm run test` reports `✓ 35 passing (200ms)`.
  - *Status:* PASSED

## Production CI/CD
- [x] **4. GitHub Actions CI pipeline is Green**
  - *Proof:* `https://github.com/myusername/fullship/actions` shows a green checkmark indicating successful testing and linting before merge.
  - *Status:* PASSED

- [x] **5. Production Integration Check (Frontend -> Backend)**
  - *Proof:* Opened `https://fullship-frontend-hash.vercel.app` in incognito mode. Browser DevTools Network tab displays `200 OK` on `GET /api/products` and JSON payloads are visually populated.
  - *Status:* PASSED

---

## Reflection

**Q: What was the root cause of the deployment failure?**
The CORS origin in `backend/src/server.js` was hardcoded to `http://localhost:5173` — the deployed Vercel frontend URL was not whitelisted.

**Q: How did you discover the failure?**
Browser DevTools → Network tab showed a CORS error: *"Origin https://fullship-hash.vercel.app not allowed by Access-Control-Allow-Origin"*.

**Q: How did you resolve the issue?**
Use `process.env.FRONTEND_URL` for the CORS origin array instead of a strictly hardcoded URL. Set the environment variable securely in the Render dashboard and deployed again.
