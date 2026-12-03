# Seats of Power: translations

The in-game texts of **[Seats of Power](https://steamcommunity.com/sharedfiles/filedetails/?id=3849916968)**, a mod
for Geoplanetical, in the game's 19 languages.

English (`lang/en.json`) is the original. The other 18 languages were translated with AI, and only Spanish was
checked by a person. If something in your language reads wrong, sounds odd, or uses a word the game itself does
not, please fix it here.

## How to fix a text

1. Open the file of your language in `lang/` (for example `lang/de.json`) and click the pencil (Edit).
2. Find the line and change only the text after the colon:
   ```json
   "ui.hq.reserve": "Rücklage",
   ```
3. Keep every `{placeholder}` exactly as it is, braces included (`{n}`, `{name}`, `{pct}`...). You may move it
   to wherever your grammar needs it, but not rename, remove or add one. The game puts a number or a name there.
4. Do not change the keys (the part before the colon), and do not add or remove lines.
5. Commit to a new branch and open a pull request. A check runs on it and says if a placeholder or a key went
   wrong.

Not sure about a word? Open an issue instead, with the line and what you would write.

## Files

| File | Language | File | Language |
|---|---|---|---|
| `en.json` | English (original) | `pl.json` | Polish |
| `es.json` | Spanish | `cs.json` | Czech |
| `fr.json` | French | `hu.json` | Hungarian |
| `de.json` | German | `el.json` | Greek |
| `it.json` | Italian | `uk.json` | Ukrainian |
| `pt-BR.json` | Portuguese (Brazil) | `ru.json` | Russian |
| `nl.json` | Dutch | `tr.json` | Turkish |
| `id.json` | Indonesian | `zh-Hans.json` | Chinese (Simplified) |
| `ja.json` | Japanese | `ko.json` | Korean |
| `th.json` | Thai | | |

Some texts are pieces of a longer sentence: `ui.ask.dir.*` goes into the `event.seats_ask_*` sentences as `{what}`,
`ui.mob.side.*` into `event.seats_mob_done` as `{side}`. Read them together.

Accepted fixes go into the next update of the mod on the Workshop.

## Checking locally

```
node tools/check.js
```

Needs only Node.js. It checks that every file is valid JSON, has exactly the keys of `en.json`, and keeps every
placeholder of each English text.
