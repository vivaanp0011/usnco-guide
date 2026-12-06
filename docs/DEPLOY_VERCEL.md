# Deploy to Vercel (thespicynugget69@gmail.com)

This project is a standard Next.js app. The agent cannot log into your Vercel account without a **deploy token** you add to your Cloud Agent environment (not in chat).

## Option A — CLI deploy from a Cloud Agent (recommended)

1. Log in to [Vercel](https://vercel.com) as **thespicynugget69@gmail.com**.
2. Open [Account → Tokens](https://vercel.com/account/tokens) and create a token (e.g. name: `usnco-guide-deploy`).
3. In **Cursor → Cloud Agents → Environment → Secrets** (for the environment that runs this repo), add:
   - `VERCEL_TOKEN` = your token
4. Start a new agent run (or follow up on this chat) and ask it to run:
   ```bash
   npm run deploy:vercel
   ```

The script uses `vercel deploy --prod --yes` and attaches the deployment to the account that owns the token.

## Option B — Git integration (no token on the VM)

1. Create a GitHub repository (e.g. `usnco-guide`) and push `main`.
2. In Vercel: **Add New → Project** → import that repo → Framework: Next.js → Deploy.

Future pushes to `main` auto-deploy.

## Local deploy (your laptop)

```bash
npm i -g vercel
vercel login   # as thespicynugget69@gmail.com
vercel --prod
```