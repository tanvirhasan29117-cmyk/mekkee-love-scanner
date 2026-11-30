# A Special Love Scanner for Mekkee 💗
React + Vite. Welcome screen → question → YES (confetti + hugging bears) / NO (shy bear) → QR share.

## Run locally
    npm install
    npm run dev        # open the printed URL
    npm run build      # production build in /dist

## Deploy (free) — the QR uses the live URL automatically
### Netlify (easiest, no CLI)
1. `npm install && npm run build`
2. Go to https://app.netlify.com/drop and drag the **dist** folder in.
3. Open your new `https://xxxx.netlify.app` link.

### Vercel
1. Push this folder to GitHub, then "Add New Project" at https://vercel.com and import it.
   (Framework: Vite, build `npm run build`, output `dist` — auto-detected.)
2. Or CLI: `npm i -g vercel && vercel --prod`

## Get the real QR code
Open the **deployed** link on your phone/PC, tap the QR button (bottom-right),
then **Download QR Code** or **Copy Link**. The QR is generated from the exact URL
the page is served from, so it always points to the real site (never a placeholder).
Don't use the QR from `localhost` — it only works on your own network.
