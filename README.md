HoopScout - NBA Stats Browser

![HoopScout Screenshot](screenshot.png)

Features:
- Search any NBA player by name
- Click through to a full player profile
- Browse all 30 teams filtered by conference
- Loading states, empty results, and API errors all handled

Tech Stack: React 18, React Router v6, custom useFetch hook, CSS custom properties

API: balldontlie (https://www.balldontlie.io) - free tier
Endpoints:
  GET /v1/players?search={name}
  GET /v1/players/{id}
  GET /v1/teams

Setup:
1. npm install
2. Get free API key at https://www.balldontlie.io
3. Add key to src/config.js
4. npm start

Known limitations:
- Free tier has rate limits - wait and retry if errors appear
- No player images available via this API
- Season stats require a paid endpoint