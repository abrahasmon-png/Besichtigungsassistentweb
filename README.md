# Besichtigungsassistenz – Smon Abraha

React (Create React App) Projekt für die Landingpage.

## Lokal starten
```
npm install
npm start
```
Öffnet http://localhost:3000

## Build
```
npm run build
```

## Deploy auf Vercel
1. Repo bei GitHub anlegen und diesen Ordner hochladen.
2. Auf vercel.com → New Project → Repo wählen.
3. Framework Preset: **Create React App** (optional).
4. Build Command: `npm run build`
5. Output Directory: `build`
6. Deploy

## Hinweise
- Einstiegspunkt: `src/index.js` rendert `App` nach `public/index.html#root`.
- Bei Build-Fehlern Logs prüfen (Vercel → Deploy → Logs).
