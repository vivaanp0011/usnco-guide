# Deploy to Vercel (thespicynugget69@gmail.com)

This project is a standard Next.js app. The agent cannot log into your Vercel account without a **deploy token** you add to your Cloud Agent environment (not in chat).

## Option A — CLI deploy from a Cloud Agent (recommended)

1. Log in to [Vercel](https://vercel.com) as **thespicynugget69@gmail.com**.
2. Open [Account → Tokens](https://vercel.com/account/tokens) and create a token (e.g. name: `usnco-guide-deploy`).
3. Add `VERCEL_TOKEN` where Cloud Agents **inject** secrets into the VM:
   - **Not** Grok Build “App” publish secrets (those do not reach the shell).
   - **Not** only the global Secrets page unless that secret is attached to the **Environment** this repo uses.
   - Use **Cloud Agents → Environments →** (your environment) **→ Secrets**, name exactly `VERCEL_TOKEN`.
4. **Start a new agent run** on that environment (or Save the environment and relaunch). On the VM you should have `CLOUD_AGENT_INJECTED_SECRET_NAMES` containing `VERCEL_TOKEN`.
5. Ask the agent to run:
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