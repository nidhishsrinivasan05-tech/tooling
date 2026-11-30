# GitHub Actions: Pipeline Design Challenge

## A. Pipeline Architecture

```mermaid
flowchart LR
    T["Trigger: PR or Push to main / develop"] --> C["Concurrency Guard (cancel-in-progress)"]
    C --> Q["Job: quality (ESLint + Prettier)"]
    C --> BT["Job: build-and-test (Jest)"]
    Q --> B["Job: build (Verify + Upload Artifact)"]
    BT --> B
    B -->|"push to develop"| DS["Job: deploy-staging (env: staging)"]
    B -->|"push to main"| DP["Job: deploy-production (env: production, approval)"]
```

- **Triggers**: `pull_request` on `main` and `develop` for pre-merge verification; `push` on `main` and `develop` for post-merge verification and deployment.
- **Parallelism**: `quality` and `build-and-test` run concurrently because linting and unit tests are independent.
- **Sequential Dependencies**: `build` uses `needs: [quality, build-and-test]` so artifacts are only packaged if checks pass. `deploy-*` uses `needs: build` and runs only on `push` (never on untrusted PRs).

---

## B. Key Engineering Decisions

1. **Parallelism**: Running `quality` and `build-and-test` in parallel cuts feedback time in half while keeping failure signals clear (lint failure vs test failure). `build` and `deploy` are sequential so broken code is never packaged or deployed.
2. **Caching**: `actions/setup-node@v4` with `cache: 'npm'` caches the `~/.npm` directory keyed by the hash of `package-lock.json`. Any dependency update automatically invalidates the cache.
3. **Dependencies & Artifacts**: Each job runs `npm ci` against the cached npm store for fast, reproducible installs. The `build` job produces a clean bundle via `actions/upload-artifact@v4` so deploy jobs download the exact verified artifact rather than rebuilding.
4. **Triggers**: Pull requests run `quality`, `build-and-test`, and `build` (dry-run). Pushes to `develop` / `main` run the same checks plus environment deployment.
5. **Failures**: Any failure in `quality`, `build-and-test`, or `build` halts downstream jobs immediately via `needs:` and blocks PR merging via branch protection rules.
6. **Deployment & Secrets**: Production is isolated using a GitHub `environment: production` with required reviewers (manual approval), environment-scoped secrets (`MONGO_URI`), and `if: github.event_name == 'push' && github.ref == 'refs/heads/main'`.

---

## C. Scenario Answers

1. **Tests now take 15 minutes. How would you reduce pipeline time?**
   - Shard tests across parallel runners using a `strategy.matrix` (e.g., `--shard=1/4` through `4/4`).
   - Split fast unit tests from slower integration/E2E tests, running unit tests on every commit and heavy E2E suites only on PRs to `main` or nightly.
   - Cache test/build outputs and run affected tests first (`jest --onlyChanged` on feature PRs).

2. **The team adds a staging environment. How would the deployment flow change?**
   - Merges to `develop` automatically trigger `deploy-staging` (`environment: staging`) for continuous integration testing.
   - Merges to `main` promote the verified build to `preprod`/`production` (`environment: production`), gated by manual approval or smoke tests on staging.

3. **A developer pushes several commits quickly. Should all pipeline runs execute?**
   - No. Use GitHub Actions `concurrency` with `group: ${{ github.workflow }}-${{ github.ref }}` and `cancel-in-progress: true` so superseded runs on the same branch/PR are cancelled automatically, saving runner minutes and avoiding stale feedback.

4. **Dependency installation is repeated in several jobs. Is there a better approach?**
   - Enable `cache: 'npm'` in `actions/setup-node@v4` with `npm ci` so tarballs are restored from local runner cache in seconds, or run a single `install` job that caches/shares `node_modules` (keyed on `hashFiles('package-lock.json')` + OS) when `node_modules` is small.

5. **A deployment fails halfway through. How would you reduce the risk of a broken environment?**
   - Use immutable artifacts (Docker images or versioned bundles) with **blue-green** or **rolling/canary** deployments so traffic only switches after `/health` checks pass.
   - Keep database migrations backward-compatible (expand-and-contract) and automate rollback to the previous known-good release on health-check failure.
