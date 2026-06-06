# repo-relay-docs

Living documentation for [Repo Relay](https://github.com/blamechris/repo-relay) — a GitHub-to-Discord integration bot that relays PR, CI, issue, release, deployment, and security-alert notifications to Discord with threaded updates.

Built with [Quartz 4](https://quartz.jzhao.xyz/) over an Obsidian vault (`content/`). Deployed to GitHub Pages and served at **https://www.blamechris.com/repo-relay-docs/**.

## Local development

```bash
npm ci
npx quartz build --serve   # preview at http://localhost:8080
```

## Deploy

Push to `main` — the deploy Action builds the Quartz site and publishes it to the `gh-pages` branch automatically.

## Source of truth

The canonical source is the [repo-relay repository](https://github.com/blamechris/repo-relay) and its README. This wiki mirrors it; see `CLAUDE.md` for the sync protocol.
