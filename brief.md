# Spotify-like Web App — Full-stack (React + Node)

> **Important legal note:** This project is a learning/template project that *imitates the layout and features* of a music streaming web app for educational purposes only. Do **not** copy Spotify's logos, visual assets, or use their trademarked branding in production. To integrate real Spotify content and playback you must use the **Spotify Web API** and **Web Playback SDK** and follow Spotify’s developer policies. See the README below for details.

---

## Overview

This repository scaffolds a full-stack web application that reproduces the **look-and-feel** and common features of a modern music web player (landing, search, browse, player bar, playlists, responsive layout). It uses:

* **Frontend:** React (Vite or Create React App), Tailwind CSS, React Router, react-icons
* **Backend:** Node.js + Express (handles OAuth with Spotify, token refresh, proxy endpoints)
* **Auth & Playback:** Spotify Web API (authorization code flow) and optionally Web Playback SDK for streaming in-browser (requires Spotify Premium). If you don't want to use Spotify, the app supports placeholder/local audio files.
* **DB (optional):** MongoDB (for user preferences, saved playlists)

---

## What this README provides

1. Project structure
2. Setup steps (dev environment)
3. Frontend and backend example code snippets (key files)
4. How to wire Spotify OAuth + Web Playback SDK (notes + endpoints)
5. Responsive & assets guidance (icons, images)
6. Deployment tips

---

## Important references

* Spotify web player: [https://open.spotify.com/](https://open.spotify.com/).
* Spotify Web API docs (metadata, playlists, playback): [https://developer.spotify.com/documentation/web-api](https://developer.spotify.com/documentation/web-api).
* Spotify Web Playback SDK (in-browser playback): [https://developer.spotify.com/documentation/web-playback-sdk](https://developer.spotify.com/documentation/web-playback-sdk).
* Note: Spotify changed API access rules in late 2024 which may affect some endpoints for new apps. Check Spotify developer news for up-to-date limits.

---

## Project structure (recommended)

```
spotify-clone/
├─ backend/
│  ├─ package.json
│  ├─ server.js                # Express app, /auth routes
│  ├─ routes/spotify.js        # Spotify-related endpoints
│  └─ .env                    # SPOTIFY_CLIENT_ID, SECRET, REDIRECT_URI
├─ frontend/
│  ├─ package.json
│  ├─ vite.config.js
│  ├─ src/
│  │  ├─ main.jsx
│  │  ├─ App.jsx
│  │  ├─ pages/
│  │  │  ├─ Home.jsx
│  │  │  ├─ Browse.jsx
│  │  │  ├─ Search.jsx
│  │  │  └─ Playlist.jsx
│  │  ├─ components/
│  │  │  ├─ PlayerBar.jsx
│  │  │  ├─ Sidebar.jsx
│  │  │  └─ TrackList.jsx
│  │  └─ styles/tailwind.css
│  └─ public/
│     └─ assets/              # placeholders for album art, icons
└─ README.md
```

---

## Quick setup (local development)

### Backend (Node/Express)

1. `cd backend`
2. `npm init -y`
3. `npm i express axios dotenv cookie-parser cors` (and `nodemon` as devDependency)
4. Create `.env` with:

```
SPOTIFY_CLIENT_ID=your_client_id
SPOTIFY_CLIENT_SECRET=your_client_secret
REDIRECT_URI=http://localhost:8888/callback
FRONTEND_URI=http://localhost:3000
SESSION_SECRET=some_secret
```

5. Start with `node server.js` or `nodemon server.js`.

### Frontend (React + Vite)

1. `cd frontend`
2. `npm create vite@latest . --template react` or `npx create-react-app .`
3. `npm i react-router-dom react-icons axios` and `npm i -D tailwindcss postcss autoprefixer` then setup Tailwind.
4. `npm run dev` (Vite) or `npm start` (CRA)

---

## Backend: example `server.js` (simplified)

```js
// backend/server.js
require('dotenv').config();
const express = require('express');
const axios = require('axios');
const querystring = require('querystring');
const cookieParser = require('cookie-parser');
const cors = require('cors');

const app = express();
app.use(cors({ origin: process.env.FRONTEND_URI, credentials: true }));
app.use(cookieParser());
app.use(express.json());

const CLIENT_ID = process.env.SPOTIFY_CLIENT_ID;
const CLIENT_SECRET = process.env.SPOTIFY_CLIENT_SECRET;
const REDIRECT_URI = process.env.REDIRECT_URI;

function basicAuthHeader() {
  return Buffer.from(`${CLIENT_ID}:${CLIENT_SECRET}`).toString('base64');
}

// 1) Login route — redirect user to Spotify authorize
app.get('/auth/login', (req, res) => {
  const scopes = [
    'user-read-playback-state',
    'user-modify-playback-state',
    'user-read-currently-playing',
    'playlist-read-private',
    'playlist-modify-private',
    'user-read-email',
    'user-read-private'
  ].join(' ');

  const url = 'https://accounts.spotify.com/authorize?' + querystring.stringify({
    response_type: 'code',
    client_id: CLIENT_ID,
    scope: scopes,
    redirect_uri: REDIRECT_URI,
    show_dialog: true
  });
  res.redirect(url);
});

// 2) Callback to exchange code for tokens
app.get('/callback', async (req, res) => {
  const code = req.query.code || null;
  try {
    const tokenResp = await axios.post('https://accounts.spotify.com/api/token', querystring.stringify({
      grant_type: 'authorization_code',
      code,
      redirect_uri: REDIRECT_URI
    }), { headers: { 'Authorization': `Basic ${basicAuthHeader()}`, 'Content-Type': 'application/x-www-form-urlencoded' } });

    const { access_token, refresh_token, expires_in } = tokenResp.data;
    // store tokens in secure cookie or DB
    res.cookie('access_token', access_token, { httpOnly: true });
    res.cookie('refresh_token', refresh_token, { httpOnly: true });
    res.redirect(process.env.FRONTEND_URI);
  } catch (err) {
    console.error(err.response?.data || err.message);
    res.status(500).send('Auth error');
  }
});

// 3) Token refresh endpoint
app.get('/refresh_token', async (req, res) => {
  const refreshToken = req.cookies.refresh_token;
  try {
    const r = await axios.post('https://accounts.spotify.com/api/token', querystring.stringify({
      grant_type: 'refresh_token',
      refresh_token: refreshToken
    }), { headers: { 'Authorization': `Basic ${basicAuthHeader()}`, 'Content-Type': 'application/x-www-form-urlencoded' } });
    res.json(r.data);
  } catch (err) {
    res.status(500).json({ error: 'failed to refresh' });
  }
});

// 4) Example proxy endpoint to search
app.get('/api/search', async (req, res) => {
  const q = req.query.q;
  const token = req.cookies.access_token;
  try {
    const r = await axios.get('https://api.spotify.com/v1/search', { params: { q, type: 'track,artist,album', limit: 20 }, headers: { 'Authorization': `Bearer ${token}` } });
    res.json(r.data);
  } catch (err) {
    res.status(500).json({ error: 'search failed' });
  }
});

const PORT = process.env.PORT || 8888;
app.listen(PORT, () => console.log(`Server listening ${PORT}`));
```

> **Note:** Securely store tokens (do not expose client secret in frontend). Use HTTPS in production.

---

## Frontend: key ideas + snippets

### `src/main.jsx`

```jsx
import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import './styles/tailwind.css'

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
)
```

### `src/App.jsx` (layout)

```jsx
import { Routes, Route } from 'react-router-dom'
import Sidebar from './components/Sidebar'
import PlayerBar from './components/PlayerBar'
import Home from './pages/Home'
import Search from './pages/Search'

export default function App(){
  return (
    <div className="min-h-screen flex flex-col">
      <div className="flex flex-1">
        <Sidebar />
        <main className="flex-1 p-6">
          <Routes>
            <Route path="/" element={<Home/>} />
            <Route path="/search" element={<Search/>} />
          </Routes>
        </main>
      </div>
      <PlayerBar />
    </div>
  )
}
```

### `PlayerBar.jsx` (basic)

```jsx
import React from 'react'

export default function PlayerBar(){
  return (
    <div className="h-20 bg-gray-900 text-white flex items-center px-4">
      <div className="flex items-center gap-4">
        <img src="/assets/placeholder.jpg" alt="art" className="w-12 h-12 rounded" />
        <div>
          <div className="text-sm">Track Title</div>
          <div className="text-xs text-gray-300">Artist</div>
        </div>
      </div>
      <div className="flex-1 flex justify-center">
        {/* Play / Pause / Prev / Next buttons */}
      </div>
      <div className="w-40 text-right">00:00 / 03:30</div>
    </div>
  )
}
```

---

## How to implement playback

### Option A — Use the Spotify Web Playback SDK (best to play Spotify tracks)

* Requires **Spotify Premium** for the account playing music and a registered app.
* Flow: After OAuth, initialize the SDK on the client with the access token and create a Player instance. SDK lets you `play`, `pause`, `seek`, and listen to `player_state_changed`.
* Docs: [https://developer.spotify.com/documentation/web-playback-sdk](https://developer.spotify.com/documentation/web-playback-sdk).

### Option B — Use local audio files (for demo)

* Store audio files in `/public/audio` and use an HTML5 `<audio>` element or WebAudio API to implement play/pause/seek.

---

## Responsive design & icons

* Use **Tailwind CSS** utility classes to make the layout responsive (flex, grid, breakpoints `md`, `lg`).
* Use `react-icons` for consistent icons (play, pause, heart, search).
* Use low-res placeholder album art while loading: generate 300×300 JPEG/PNG and lazy-load with `loading="lazy"`.

---

## Assets & legal

* **Do not** ship Spotify's logo or trademarked graphics. Use your own logo or clearly label the project as a learning clone.
* For testing, use placeholder artwork from Unsplash or generated art. Replace with the real album art only if you have legal rights or when using the Spotify API which returns album art URLs.

---

## Known limitations & caveats

1. **Playback**: Spotify's Web Playback SDK requires Premium and a user token. You cannot stream Spotify tracks purely from the API without using their authorized playback SDK. (See Web Playback SDK docs.)
2. **API access changes**: Spotify updated API policies in late 2024 — some endpoints or new-app access may be limited. If you rely on endpoints for editorial playlists or related-artist graphs, check the current developer policy and request elevated access if needed.
3. **Legal**: Do not publish a service that impersonates Spotify or offers unlicensed streaming.

---

## Deployment

* Backend: deploy to Heroku / Railway / Render. Ensure environment variables and HTTPS.
* Frontend: Vercel / Netlify. Configure OAuth redirect URI to the production backend.

---

## Next steps / feature ideas

* Add search autocomplete, recommendations using Spotify endpoints.
* Implement queue management and crossfade effects (client-side audio mixing).
* Add user library sync, follow artists, create playlists.

---

## Want the full code files?

If you want, I can generate the entire project structure with full React components and a working Express server in this repo (one file per component). Note: I will **not** embed Spotify's proprietary assets — I will use placeholders and show where to plug in your Spotify client id + secret.

---

*End of README*
