# Production deployment

The Next.js project is named `usncoguide`. The public production domain is [usncoguide.vercel.app](https://usncoguide.vercel.app). The source repository is [vivaanp0011/usnco-guide](https://github.com/vivaanp0011/usnco-guide).

## Release

1. Run the [local checks](../README.md#verify-a-change), including the production build. Check the working tree and record the reviewed commit SHA.
2. Push or merge the reviewed change to `main` on GitHub.
3. In Vercel, check for a production deployment for that exact SHA. When the Git integration is active, wait for its build. If a deployment must be started manually, use the existing project and the same Git commit.
4. Confirm that the production alias points to a ready deployment. Inspect logs if the build fails.

For an authorized manual CLI deployment, first check `vercel whoami` and the project link. Use a clean checkout of the published commit. The existing `npm run deploy:vercel` script requires a separately installed, authenticated Vercel CLI. Never commit credentials, pulled environment files or `.vercel` state.

## Verify the release

```sh
npm run test:pages -- https://usncoguide.vercel.app
npm run test:a11y -- https://usncoguide.vercel.app
```

Use a browser to check the homepage, periodic table, reading layout, one saved answer and a deep link to an exam question. Check the deployment logs for runtime errors. If a release is broken, use Vercel’s project history to identify the previous healthy deployment and follow the project owner’s rollback process.
