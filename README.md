# Samay Thakur portfolio

Live site: https://samaythakur.vercel.app

A static website in plain HTML, CSS and JavaScript. There is no build step, server or database.

| File | What it does |
|---|---|
| `content.js` | All the words, links and projects. **Edit this one.** |
| `media/` | Project pictures and videos |
| `media/small/`, `pictures.js` | Lighter copies of the pictures, so pages load fast. After adding or replacing a picture, run `python3 tools/small-pictures.py` |
| `index.html` | Page structure |
| `style.css` | Look: colors are at the top |
| `app.js` | Builds the pages from `content.js` |
| `assets/` | Font, icon and sharing picture |
| `vercel.json` | Security settings for Vercel |

## Change something

1. Open `content.js` on GitHub and select the pencil icon.
2. Change the words between the quotes. Keep every quote and comma.
3. Commit. Vercel updates the site in about a minute.

To add a project, copy one `{ ... }` block in `projects`, give it a new `id`, and change the words. The top of `content.js` explains every option.

If the page goes blank, a quote or comma is missing. Undo the last commit and try again.

## Run it on your computer

```
python -m http.server
```

Then open http://localhost:8000

The Instrument Sans font is used under the SIL Open Font License (`assets/FONT-LICENSE.txt`).
