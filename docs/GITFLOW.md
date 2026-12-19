# GitFlow & Versioning — `aoe2-overlay`

Never develop or commit directly to `main`.

## Permanent Branches
- **`main`**: Stable releases only. Receives merges from `develop` or `hotfix/*` with SemVer tags (`vX.Y.Z`).
- **`develop`**: Integration branch for completed phases and fixes.

## Temporary Branches
- **`feature/phase-XX-<name>`**: Branched from `develop`, merged back into `develop` (`--no-ff`).
- **`fix/<name>`**: Branched from `develop`, merged back into `develop`.
- **`hotfix/<name>`**: Branched from `main`, merged into both `main` and `develop`.

## Commit Convention
Use Conventional Commits: `feat:`, `fix:`, `perf:`, `test:`, `docs:`, `chore:`, `refactor:` (with optional scopes like `feat(engine):`, `feat(overlay):`, `feat(editor):`, `feat(tauri):`).
