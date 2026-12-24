# Website backup and restoration plan

## GitHub source snapshot
The branch preservation/production-2026-12-24 is a source snapshot of the exact production commit:
- main: 6c42fcf4e03fc57c50c2e5ad89bef642b9289c95
- preservation branch: same SHA

The commit's Git tree contains 107 entries: 89 files and 18 directories. It includes Astro source, layouts, CSS, assets, images, PDFs, project pages, configuration, package-lock and GitHub Actions workflows. The scan found no Git submodules, symlinks, .gitattributes, .gitmodules or .lfsconfig. No Git LFS setup was found. Largest tracked file is 318,536 bytes; repository metadata reports about 3.6 MB.

This preserves all tracked website files at that commit, but a branch is not technically immutable against an authorized writer. Treat preservation as read-only.

## Published website build snapshot
- Successful Pages run: 51658442472
- Run URL: https://github.com/marcelosofficial-ctrl/portfolio/actions/runs/51658442472
- Built commit: 6c42fcf4e03fc57c50c2e5ad89bef642b9289c95
- Artifact: github-pages, 2,589,959 bytes
- SHA-256: 6d614efd3c9d1b16441c52cb1105caf50551f65f975521cd45aa15d5336d9949
- ZIP integrity test: passed; nested artifact.tar extracted; 75 deployed files.

The artifact expires on GitHub Actions after a short retention window. A separate copy was downloaded into the originating working session as portfolio-production-dist-2026-12-24.zip. The Git branch is the durable source backup; the ZIP is a point-in-time compiled copy of the published site.

## Full offline Git backup
GitHub documents mirror cloning as the way to back up the full repository including revision history. A source ZIP from the GitHub Code menu is not equivalent; it omits Git history and refs.

On a trusted computer with Git installed:

~~~bash
git clone --mirror https://github.com/marcelosofficial-ctrl/portfolio.git portfolio.git
cd portfolio.git
git fsck --full
git bundle create ../portfolio-all-refs.bundle --all
git bundle verify ../portfolio-all-refs.bundle
~~~

Copy both portfolio.git and portfolio-all-refs.bundle to a separate drive or trusted backup location. Repeat after major milestones. If future commits add Git LFS, install Git LFS and run git lfs fetch --all in the mirror. This snapshot has no LFS config.

## Restore to a new empty GitHub repository
Only use an empty destination. A mirror push updates all refs and can overwrite or delete refs in the target:

~~~bash
git clone --mirror /path/to/portfolio.git portfolio-restore.git
cd portfolio-restore.git
git push --mirror https://github.com/OWNER/NEW-EMPTY-REPOSITORY.git
~~~

For a bundle restore, clone from the bundle, verify it, then push intended refs to an empty remote. Never mirror-push into an existing repository containing unrelated work.

## What Git does not back up
A commit does not contain all GitHub account/repository settings. Check separately:
- Pages custom domain / DNS, if any;
- Pages source and deployment environment;
- branch protection / repository rules;
- Actions environments and secret names (never export secret values into this public repo);
- external DNS, analytics or third-party configuration.

The deploy workflow is committed in .github/workflows/deploy-pages.yml. It triggers on main pushes and workflow_dispatch, runs Node 22, npm ci and npm run build:verify, normalizes the Pages base path, uploads github-pages then deploys. CI runs for pull requests targeting main and manual dispatch.

## Safe working pattern
1. Never edit main during design.
2. Keep preservation branch read-only.
3. Use design/career-brand-refresh-2026-12-24 for website changes.
4. Keep GitHub profile changes in a separate branch of its repository.
5. Before any production merge, show exact diff, tests and before/after. Wait for explicit owner approval.
6. After approved deployment, create a new source preservation snapshot; do not overwrite the 2026-12-24 snapshot.
