# X Mutual Follow Check

A lightweight Chrome extension for `x.com` that highlights mutual follows and one-way follows in user lists.

## Features

- Automatically activates on `https://x.com/*`
- Marks mutual follows with a green outline and `MUTUAL` badge
- Marks one-way follows with a red outline and `ONE-WAY` badge
- Works with dynamically loaded lists while scrolling
- Avoids fragile style-class matching as much as possible

## How It Works

The extension checks whether:

- You are already following the user
- The page shows the `follows you` indicator

Rules:

- `MUTUAL`: you follow them and they follow you
- `ONE-WAY`: you follow them but they do not follow you

## Install Locally

1. Open Chrome and go to `chrome://extensions/`
2. Enable `Developer mode`
3. Click `Load unpacked`
4. Select this project folder

## Project Structure

```text
manifest.json   Chrome extension manifest
content.js      DOM detection and overlay rendering
styles.css      Overlay and badge styles
```

## Notes

- This extension depends on X's current DOM structure.
- If X changes button labels, attributes, or user cell structure, selectors in `content.js` may need to be updated.

## License

MIT
