# Changelog

All notable changes to **Free-LLM Router** are documented here.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and the router follows [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

Changes to the provider directory (new providers, ended free tiers, models added
or removed) are not listed here: see the live [directory changelog](https://free-llm.com/changelog)
and the monthly [`data-YYYY.MM` releases](https://github.com/nejib1/Free-LLM/releases).

## [Unreleased]

## [1.3.0] - 2026-11-28

### Added

- `free-llm doctor`, `free-llm status`, and the dashboard *Connect your tools* page now show the `ssh -L` tunnel tip (and `--host 0.0.0.0` alternative) when running on localhost (#46, #50, thanks @pvnpll).
- `free-llm completion bash|zsh|fish` prints a tab-completion script, including provider names after `free-llm keys add` (#41).
- Unit tests for the think-tag stripper and the tool-call rescue in `router/src/filters.js` (#42).
- The dashboard is translated into French, Spanish, Simplified and Traditional Chinese, Japanese and Korean. It follows the browser language, and a selector in the sidebar switches instantly. Adding a language is one JSON file in `router/public/i18n/` (#44).

## [1.2.1] - 2026-11-26

### Changed

- Dashboard overview: the router's own key is labelled "Router key, created for you" so nobody thinks they have to find an API key first, and guest mode is presented as what it is: the router already answers with no key at all.

## [1.2.0] - 2026-11-26

### Changed

- Redesigned dashboard: grouped navigation with icons and the router's status always visible, an overview with your connection details (key hidden until you reveal it) and a setup checklist, connected providers listed first on the keys page, a chat-style playground with example prompts, switches in the models list and settings, a sign-in screen for remote access, and a reworked dark theme. Same features and API, still a single file with no build step and no network requests.

## [1.1.1] - 2026-11-26

### Added

- When the router is started in an SSH session and listens on localhost only, the startup message prints the `ssh -L` command to run on your own computer to open the dashboard.

## [1.1.0] - 2026-11-26

### Added

- `--json` for `free-llm status`, `free-llm models` and `free-llm providers`: the same information as JSON on stdout, for scripts, status bars and CI checks (#43, thanks @tridev-tej).

## [1.0.3] - 2026-11-24

### Added

- `CHANGELOG.md`, `SECURITY.md`, `SUPPORT.md` and a code of conduct.

### Fixed

- `auto:reasoning` now recognizes MiniMax-M3.1-Flash across its catalog IDs (#40, thanks @octo-patch). Always-thinking models without a keyword in their id now go in one `ALWAYS_THINKING` list.

### Documentation

- A requested model or `provider/model` is a preference: with `fallback_to_auto` on (the default) another free model may answer. Thanks to the Open Agent API test in discussion #39.

## [1.0.2] - 2026-11-23

### Changed
- No more "guest mode" promise: the last provider that answered without an account has ended its free tier, so the router now says clearly that it needs at least one free key (start banner, dashboard, guided setup, `doctor`). Guest access still switches itself on if the catalog lists a no-account provider again.
- `free-llm keys add` no longer keeps a key the provider refuses (use `--force` to keep it anyway), and an unknown provider name gets a "did you mean" instead of the usage line.
- `free-llm service` without `install` / `uninstall` prints its usage instead of installing.
- Provider examples in the dashboard and docs follow the current catalog.

### Fixed
- The CLI crashed with `EPIPE` when its output was piped into a command that stops early (`free-llm providers | head`).
- Dashboard: the Models and Activity tables no longer overflow on a phone.
- `free-llm update` reported a custom catalog address as "GitHub mirror".
- `free-llm keys` showed short keys in full; "1 models" is now "1 model".

## [1.0.1] - 2026-11-18

### Security

- API keys are now locked to their provider's address. The first time a key is used it is pinned to that provider's domain (for example `api.groq.com`). If the catalog ever pointed that provider somewhere else, the router refuses to send the key and shows a warning (`free-llm doctor` explains how to clear it).

### Added

- Privacy information where a key is requested: in the guided setup, next to every key field in the dashboard ("sent only to api.groq.com") and in a new "Is it safe?" section of the router README.
- A test covering key pinning.

## [1.0.0] - 2026-11-18

First public release.

### Added

- One local endpoint, compatible with the OpenAI Chat Completions and Responses APIs, the Anthropic Messages API, the Ollama API, embeddings, and an MCP server.
- Live catalog of free providers and models from free-llm.com, refreshed automatically, with a bundled snapshot as offline fallback.
- Instant failover on rate limits, daily quotas, errors, timeouts and empty answers; reads `Retry-After` and rate-limit headers; rotates several keys per provider.
- Routing profiles: `auto`, `auto:coding`, `auto:fast`, `auto:smart`, `auto:long`, `auto:vision`, `auto:reasoning`, `auto:spread` and `auto:fusion`.
- Guest mode: works with zero keys to try it out.
- One-command setup for coding agents: `free-llm setup claude` (also `codex`, `opencode`, `aider`), with a backup of the previous configuration.
- Compatibility fixes for weaker free models: tool calls written as text are recovered, `<think>` blocks hidden, unsupported parameters retried.
- Web dashboard (keys, models, playground, live activity, settings) and CLI (`free-llm help`, `free-llm doctor`).
- Keys stored on the user's computer, encrypted with AES-256-GCM. No account, no telemetry.
- Installers for macOS/Linux (`install.sh`) and Windows (`install.ps1`), `npx`/`npm` install from GitHub, and a Dockerfile.
- Zero runtime dependencies, Node.js 18+.

[Unreleased]: https://github.com/nejib1/Free-LLM/compare/router-v1.3.0...HEAD
[1.3.0]: https://github.com/nejib1/Free-LLM/compare/router-v1.2.1...router-v1.3.0
[1.2.1]: https://github.com/nejib1/Free-LLM/compare/router-v1.2.0...router-v1.2.1
[1.2.0]: https://github.com/nejib1/Free-LLM/compare/router-v1.1.1...router-v1.2.0
[1.1.1]: https://github.com/nejib1/Free-LLM/compare/router-v1.1.0...router-v1.1.1
[1.1.0]: https://github.com/nejib1/Free-LLM/compare/router-v1.0.3...router-v1.1.0
[1.0.3]: https://github.com/nejib1/Free-LLM/compare/router-v1.0.2...router-v1.0.3
[1.0.2]: https://github.com/nejib1/Free-LLM/compare/router-v1.0.1...router-v1.0.2
[1.0.1]: https://github.com/nejib1/Free-LLM/compare/router-v1.0.0...router-v1.0.1
[1.0.0]: https://github.com/nejib1/Free-LLM/releases/tag/router-v1.0.0
