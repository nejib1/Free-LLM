# Dashboard translations

The router dashboard (`router/public/dashboard.html`) is translated with one JSON file per language in this folder. The English text is the key, so there is nothing to look up: a missing or empty entry simply shows the English text.

Available: English, Français (`fr`), Español (`es`), 简体中文 (`zh-CN`), 繁體中文 (`zh-TW`), 日本語 (`ja`), 한국어 (`ko`).

The language follows the browser, and the selector at the bottom of the sidebar switches it instantly (the choice is remembered in that browser).

## Add a language (one pull request, one file)

```bash
node router/public/i18n/strings.mjs > router/public/i18n/de.json   # template with every string
```

1. Name the file after the language code: `de.json`, `pt-BR.json`…
2. Set `"_name"` to the language's own name (`"Deutsch"`), then fill in the values.
3. Keep `{placeholders}`, HTML tags and anything inside `<code>` exactly as they are. Product names (OpenAI, Claude Code, Groq…) stay in English.
4. Run `npm test`: it checks the file is valid, that every placeholder and tag is kept, and that no string is out of date.

## Fix or complete a language

`node router/public/i18n/strings.mjs fr` lists the strings `fr.json` doesn't have yet (new dashboard text). Improvements from native speakers are very welcome.

Everyone who adds or improves a language is credited in CONTRIBUTORS.md and in the release notes.
