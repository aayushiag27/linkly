# LINKLY
A clay-and-pop-art URL shortener built with React and Vite.

## Run
    npm install
    npm run dev      # local development
    npm run build    # production build in dist/

## Features
- Real short links from [is.gd](https://is.gd) (no API key, called with JSONP)
- Validation, loading, error and timeout states
- Custom aliases, UTM campaign tags, QR codes, sharing and click stats
- History search, CSV export and characters-saved totals
- One-click copy and the 20 most recent links saved in localStorage

## Changing provider
Replace `shorten(longUrl)` in `src/services/shortener.js`; it returns a Promise of the short URL.
JSONP runs a script from the provider, so only use one you trust. For production, prefer a small server proxy.
