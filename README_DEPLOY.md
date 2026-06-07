# Deploymentsguide — Frisör Miramar

Denna guide beskriver hur du distribuerar Frisör Miramar i produktion.
Frontend (React) hostas på **Vercel**, backend (Express.js) hostas på **Render**.

---

## Innehållsförteckning

1. [Förberedelser](#1-förberedelser)
2. [Backend — Deploy på Render](#2-backend--deploy-på-render)
3. [Frontend — Deploy på Vercel](#3-frontend--deploy-på-vercel)
4. [Miljövariabler — Referens](#4-miljövariabler--referens)
5. [Verifiera deployment](#5-verifiera-deployment)
6. [Vanliga problem & felsökning](#6-vanliga-problem--felsökning)
7. [Utveckling lokalt](#7-utveckling-lokalt)

---

## 1. Förberedelser

### 1.1 Skapa ett Turso-konto

Frisör Miramar använder **Turso** (turso.tech) som databas — en serverlös SQLite-plattform.

1. Gå till [turso.tech](https://turso.tech) och skapa ett konto
2. Installera Turso CLI:
   ```bash
   curl -sSfL https://get.turso.tech | bash
   ```
3. Logga in och skapa en databas:
   ```bash
   turso auth login
   turso db create frisor-miramar
   ```
4. Hämta anslutningsdetaljer:
   ```bash
   turso db show frisor-miramar --url    # Kopiera URL:en
   turso db tokens create frisor-miramar # Kopiera token
   ```
5. Sätt upp databasschemat genom att köra SQL-kommandona från [`schema.sql`](#databasschema) mot din Turso-databas.

### 1.2 Databasschema

Kör följande SQL mot din Turso-databas (via `turso db shell` eller Turso Dashboard):

```sql
CREATE TABLE IF NOT EXISTS services (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  subtitle TEXT,
  description TEXT,
  price TEXT,
  category TEXT,
  icon TEXT,
  duration_min INTEGER,
  is_active INTEGER DEFAULT 1,
  created_at TEXT DEFAULT (datetime('now')),
  updated_at TEXT DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS bookings (
  id TEXT PRIMARY KEY,
  service_id TEXT,
  customer_name TEXT NOT NULL,
  customer_email TEXT NOT NULL,
  customer_phone TEXT,
  booking_date TEXT NOT NULL,
  booking_time TEXT NOT NULL,
  notes TEXT,
  status TEXT DEFAULT 'confirmed',
  created_at TEXT DEFAULT (datetime('now')),
  updated_at TEXT DEFAULT (datetime('now')),
  FOREIGN KEY (service_id) REFERENCES services(id)
);

CREATE TABLE IF NOT EXISTS opening_hours (
  id TEXT PRIMARY KEY,
  day_of_week INTEGER NOT NULL,
  day_name TEXT NOT NULL,
  open_time TEXT,
  close_time TEXT,
  is_closed INTEGER DEFAULT 0,
  created_at TEXT DEFAULT (datetime('now')),
  updated_at TEXT DEFAULT (datetime('now'))
);
```

### 1.3 Seed-data

Efter att tabellerna är skapade, kör följande för att fylla i tjänster och öppettider:

<details>
<summary>Seed SQL (klicka för att expandera)</summary>

```sql
-- Tjänster
INSERT OR IGNORE INTO services (id, title, subtitle, description, price, category, icon, duration_min) VALUES
('svc-klippning', 'Klippning', 'Precision som lyfter din stil', 'En noggrann konsultation följs av ett skräddarsytt klipp som förstärker dina unika drag. Varje klippning avslutas med en avslappnande hårbottenmassage.', 'Från 895 kr', 'Klippning', '✂', 60),
('svc-farg', 'Färg', 'Nyanser som berättar din historia', 'Från subtila balayage till djärva färgskiftningar — vi använder premiumprodukter som vårdar ditt hår samtidigt som de ger fantastiska resultat.', 'Från 1 495 kr', 'Färg', '○', 120),
('svc-barbering', 'Barbering', 'Klassisk rakning & skäggvård', 'En traditionell barberingsupplevelse med varma handdukar, precisionsrakning och skäggtrimning som lämnar dig fräsch och välvårdad.', 'Från 695 kr', 'Barbering', '━', 45),
('svc-behandling', 'Behandling', 'Återhämtning för ditt hår', 'Djupverkande hårvårdsbehandlingar som återställer glans, styrka och fuktbalans. Perfekt som en återhämtande ritual mellan besöken.', 'Från 595 kr', 'Behandling', '●', 45);

-- Öppettider
INSERT OR IGNORE INTO opening_hours (id, day_of_week, day_name, open_time, close_time, is_closed) VALUES
('oh-mon', 0, 'Måndag', '09:00', '18:00', 0),
('oh-tue', 1, 'Tisdag', '09:00', '18:00', 0),
('oh-wed', 2, 'Onsdag', '09:00', '20:00', 0),
('oh-thu', 3, 'Torsdag', '09:00', '20:00', 0),
('oh-fri', 4, 'Fredag', '09:00', '18:00', 0),
('oh-sat', 5, 'Lördag', '10:00', '16:00', 0),
('oh-sun', 6, 'Söndag', NULL, NULL, 1);
```

</details>

---

## 2. Backend — Deploy på Render

### 2.1 Förbered koden

Backend-koden finns i mappen `backend/`. Den innehåller redan en `Dockerfile` för containeriserad deployment.

### 2.2 Deploy med Docker (rekommenderat)

1. **Pusha till GitHub**:
   ```bash
   cd /path/to/frisor-miramar
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/ditt-användarnamn/frisor-miramar.git
   git push -u origin main
   ```

2. **Skapa en Render Web Service**:
   - Gå till [dashboard.render.com](https://dashboard.render.com) → New → Web Service
   - Anslut ditt GitHub-repo
   - Välj **Docker** som runtime
   - **Root Directory**: `backend`
   - **Dockerfile Path**: `./backend/Dockerfile` (eller bara `Dockerfile` om root är `backend`)
   - **Port**: `3001`

3. **Sätt miljövariabler** (se avsnitt 4 nedan)

4. Klicka **Create Web Service**

Render bygger automatiskt Docker-imagen och startar tjänsten.

### 2.3 Deploy utan Docker (alternativ)

Om du föredrar att inte använda Docker:

1. Välj **Node** som runtime istället för Docker
2. **Build Command**: `npm ci --only=production`
3. **Start Command**: `node server.js`
4. **Root Directory**: `backend`

---

## 3. Frontend — Deploy på Vercel

### 3.1 Förbered koden

Frontend-koden ligger i roten av projektet (`package.json`, `vite.config.js`, `src/`).

### 3.2 Deploy till Vercel

1. Gå till [vercel.com](https://vercel.com) och logga in med GitHub
2. Klicka **Add New → Project**
3. Importera ditt GitHub-repo (`frisor-miramar`)
4. **Framework Preset**: Vite (Vercel detekterar automatiskt)
5. **Root Directory**: Lämna som `/` (hela projektet)
6. **Build Command**: `npm run build`
7. **Output Directory**: `dist`

8. **Miljövariabel** (obligatorisk för produktion):
   - **Name**: `VITE_API_URL`
   - **Value**: URL till din Render-backend, t.ex. `https://frisor-miramar-api.onrender.com`

9. Klicka **Deploy**

Vercel bygger och publicerar automatiskt. Varje gång du pushar till `main` deployas en ny version.

---

## 4. Miljövariabler — Referens

### Backend (Render)

| Variabel | Beskrivning | Krävs | Exempel |
|---|---|---|---|
| `TURSO_DATABASE_URL` | Turso databas-URL | Ja | `libsql://frisor-miramar.turso.io` |
| `TURSO_AUTH_TOKEN` | Turso auth-token | Ja | `eyJhbGciOi...` |
| `PORT` | Port för servern (anges automatiskt av Render) | Nej | `3001` |

### Frontend (Vercel)

| Variabel | Beskrivning | Krävs | Exempel |
|---|---|---|---|
| `VITE_API_URL` | Backend-URL (utan trailing slash) | Ja | `https://frisor-miramar-api.onrender.com` |

---

## 5. Verifiera deployment

När båda tjänsterna är deployade, verifiera att allt fungerar:

### Backend (Render)
```bash
# Hälso-kontroll
curl https://frisor-miramar-api.onrender.com/api/health

# Tjänster
curl https://frisor-miramar-api.onrender.com/api/services

# Öppettider
curl https://frisor-miramar-api.onrender.com/api/opening-hours
```

### Frontend (Vercel)
Öppna Vercel-URL:en i webbläsaren. Kontrollera att:
- Sidan laddas korrekt
- Bokningsmodalen öppnas när du klickar "Boka tid"
- Tjänster och öppettider visas korrekt
- En testbokning kan genomföras

---

## 6. Vanliga problem & felsökning

### "Failed to fetch" i frontend
- **Orsak**: `VITE_API_URL` är felaktig eller saknas
- **Lösning**: Kontrollera att VITE_API_URL är korrekt satt i Vercel-projektets inställningar. OBS: variabeln måste sättas **före** bygget (Vite bakar in den vid byggtid).

### Backend svarar inte
- **Orsak**: Render tjänsten har inte startat eller har kraschat
- **Lösning**: Gå till Render dashboard → Logs och kontrollera felmeddelanden. Verifiera att `TURSO_DATABASE_URL` och `TURSO_AUTH_TOKEN` är korrekta.

### Databas-fel („no such table“)
- **Orsak**: SQL-schemat har inte körts mot Turso-databasen
- **Lösning**: Kör schema-SQL från avsnitt 1.2 via `turso db shell`

### CORS-fel i webbläsaren
- **Orsak**: Backendens CORS-konfiguration tillåter inte anrop från frontend-domänen
- **Lösning**: Backend är konfigurerad med `origin: true` vilket tillåter alla domäner. Om du vill begränsa, uppdatera CORS-inställningen i `backend/server.js`.

---

## 7. Utveckling lokalt

### Starta backend
```bash
cd backend
npm install
npm run dev    # Använder node --watch för auto-restart
```
Servern startar på `http://localhost:3001`.

### Starta frontend
```bash
npm install
npm run dev
```
Frontend startar på `http://0.0.0.0:5173`. Vite proxar `/api` → `localhost:3001` automatiskt.

### Databas
I sandbox-miljön används `team-db` CLI:t automatiskt som fallback. I produktion ansluter backend direkt till Turso via `@libsql/client`.

---

## Projektstruktur

```
frisor-miramar/
├── src/                    # React frontend
│   ├── api.js              # API-klient (använder VITE_API_URL)
│   ├── App.jsx             # Huvudkomponent
│   ├── components/         # React-komponenter
│   │   ├── BookingModal.jsx # Bokningsmodal (4 steg)
│   │   ├── Services.jsx    # Tjänster (hämtas från API)
│   │   └── ...
│   └── ...
├── backend/                # Express.js backend
│   ├── server.js           # Huvudentré
│   ├── config/db.js        # Databashjälp (Turso/team-db)
│   ├── routes/             # API-routes
│   │   ├── services.js
│   │   ├── bookings.js
│   │   └── openingHours.js
│   ├── Dockerfile          # Docker-image för Render
│   └── package.json
├── package.json            # Frontend-paket
├── vite.config.js          # Vite-konfig (med API-proxy)
└── README_DEPLOY.md        # Denna fil
```