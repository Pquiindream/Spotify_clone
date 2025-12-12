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
