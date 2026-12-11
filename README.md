# Essensplaner

Wochenplan fürs Mittagessen (Mo–So) für 2 Personen, mit Einkaufsliste und Synchronisation zwischen zwei iPhones.

**Regeln:**
- Kein Gericht wiederholt sich innerhalb von 14 Tagen.
- Höchstens 1× vegetarisch pro Woche.
- Suppen gibt es an 2 Tagen hintereinander.
- Ziel ca. 700 kcal pro Person (Gerichte zwischen 650 und 800 kcal), höchstens 20 g Fett.
- Kein Fisch, keine Paprika, keine Aubergine, kein Kürbis.

## Dateien
| Datei | Inhalt |
|---|---|
| `recipes.js` | 60 Rezepte (Zutaten, Nährwerte, Zubereitung) |
| `planner.js` | Planer-Logik, Einkaufsliste |
| `app.js`, `index.html` | Oberfläche |
| `store.js`, `config.js` | Speicherung und Synchronisation (Supabase) |
| `setup.sql` | Datenbank-Einrichtung für Supabase |
| `test.mjs` | Regelprüfung: `node test.mjs` |

## Lokal testen
```
node tools/serve.mjs
```
Danach http://localhost:5173 öffnen.

## Etappe 2: Supabase einrichten (einmalig, ca. 10 Min.)
1. Auf https://supabase.com mit **Start your project** registrieren.
2. **New project** anlegen:
   - Name: `essensplaner`
   - Region: **Frankfurt (eu-central-1)**
   - Datenbank-Passwort: mit **Generate** erzeugen lassen und sicher aufbewahren.
3. Links **SQL Editor** öffnen, dann **New query**. Den Inhalt von `setup.sql` einfügen und **Run** drücken.
4. **Authentication** öffnen und unter **Sign In / Providers** die Option **Allow new users to sign up** ausschalten.
5. **Authentication** → **Users** → **Add user** → **Create new user**:
   - E-Mail und Passwort eingeben
   - **Auto Confirm User** anhaken
   - Das Ganze für jeden von euch einmal machen.
6. **Project Settings** → **API Keys** öffnen. Die **Project URL** und den **anon public** bzw. **publishable** Schlüssel in `config.js` eintragen.

## Etappe 3: Veröffentlichen mit GitHub Pages
1. Auf github.com ein neues, leeres Repository `essensplaner` anlegen (Public).
2. Hochladen mit git. Beim ersten Push öffnet sich ein Browserfenster zur GitHub-Anmeldung.
3. Im Repository unter **Settings** → **Pages** einstellen: Source **Deploy from a branch**, Branch `main`, Ordner `/ (root)`.
4. Auf dem iPhone den Link in **Safari** öffnen, dann **Teilen** → **Zum Home-Bildschirm**.

Im Repository stehen nur App-Code und Rezepte. Eure Pläne liegen geschützt in Supabase, und nur eure beiden Konten können sie lesen.
