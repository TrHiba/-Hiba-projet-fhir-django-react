# MedRecord — Application FHIR R4

Application fullstack interrogeant le serveur public **HAPI FHIR R4** pour afficher les dossiers cliniques patients.

## 🏗️ Architecture

```
fhir-app/
├── docker-compose.yml
├── backend/                      # Django REST Framework
│   ├── Dockerfile
│   ├── manage.py
│   ├── requirements.txt
│   ├── config/
│   │   ├── settings.py
│   │   ├── urls.py
│   │   └── wsgi.py
│   └── api/
│       ├── fhir_service.py       # Proxy → hapi.fhir.org
│       ├── views.py              # Endpoints REST
│       └── urls.py               # Routes
└── frontend/                     # React + Vite + TailwindCSS
    ├── Dockerfile
    ├── package.json
    ├── vite.config.js
    ├── tailwind.config.js
    ├── index.html
    └── src/
        ├── main.jsx
        ├── App.jsx
        ├── index.css
        ├── services/
        │   ├── fhirApi.js         # Appels axios vers le backend
        │   └── fhirHelpers.js     # Parseurs ressources FHIR
        ├── hooks/
        │   └── usePatient.js      # Hook données patient
        ├── components/
        │   ├── Layout.jsx
        │   ├── Spinner.jsx
        │   ├── MiniSummaryCard.jsx
        │   ├── PatientProfile.jsx
        │   ├── ObservationsList.jsx
        │   ├── ConditionsList.jsx
        │   ├── AllergiesList.jsx
        │   └── EncountersList.jsx
        └── pages/
            ├── SearchPage.jsx     # Recherche patient
            └── PatientPage.jsx    # Profil + dossier clinique
```

## 🚀 Démarrage rapide

### Avec Docker (recommandé)
```bash
docker-compose up --build
```
- Frontend : http://localhost:5173
- Backend API : http://localhost:8000/api

### Sans Docker

**Backend :**
```bash
cd backend
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

**Frontend :**
```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

## 📡 Endpoints API Django

| Méthode | Route | Description |
|---------|-------|-------------|
| GET | `/api/patients/search/?name=smith` | Recherche par nom |
| GET | `/api/patients/search/?identifier=MRN` | Recherche par identifiant |
| GET | `/api/patients/search/?birthdate=1990-01-01` | Recherche par date de naissance |
| GET | `/api/patients/{id}/` | Ressource Patient |
| GET | `/api/patients/{id}/observations/` | Observations (paginé) |
| GET | `/api/patients/{id}/conditions/` | Conditions / Pathologies |
| GET | `/api/patients/{id}/allergies/` | Allergies & Intolérances |
| GET | `/api/patients/{id}/encounters/` | Visites / Consultations |
| GET | `/api/patients/{id}/summary/` | Tout en une requête |

## 🔗 Serveur FHIR utilisé
`https://hapi.fhir.org/baseR4`

## 🛠️ Stack technique

| Couche | Technologie |
|--------|------------|
| Backend | Django 4.2 + Django REST Framework |
| Proxy FHIR | `requests` → hapi.fhir.org |
| Frontend | React 18 + Vite + TailwindCSS |
| Graphiques | Recharts |
| Routing | React Router v6 |
| HTTP client | Axios |
| Conteneurs | Docker + docker-compose |
