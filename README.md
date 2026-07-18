# INTEGRATED CROP-DISEASE-FERTILIZER MANAGEMENT SYSTEM

A full-stack app with a React frontend, a Node/Express API (auth + data), and a
Python ML service (crop recommendation, fertilizer suggestion, plant disease
detection).

## Architecture

```
frontend  --->  backend/api         (Node/Express + MongoDB)
          --->  backend/ml-service  (Python, model inference)
```

The frontend calls both backend services directly — they are independent and
do not call each other.

## Prerequisites

- Node.js 18+
- Python 3.10+
- MongoDB running locally (`mongodb://localhost:27017` by default)

## 1. Backend — API (Node)

```bash
cd backend/api
npm install
cp .env.example .env   # fill in your local Mongo URI + JWT secret
npm start
```

## 2. Backend — ML service (Python)

Model files are **not** included in this repo (too large for git). Download
them from: `<ADD YOUR DRIVE/S3 LINK HERE>`

Place them in `backend/ml-service/artifacts/`:
- `crop_recommendation_rf_model.pkl`
- `crop_recommendation_scaler.pkl`
- `fertilizer_model.pkl`
- `plant_disease_model.keras`
- `class_indices.json`

Then:

```bash
cd backend/ml-service
python -m venv venv
source venv/bin/activate   # Windows: venv\Scripts\activate
pip install -r requirements.txt
python app.py
```

## 3. Frontend

```bash
cd frontend
npm install
cp .env.example .env   # set API + ML service URLs
npm run dev
```

## Environment Variables

| Location | Variable | Example |
|---|---|---|
| `backend/api/.env` | `MONGO_URI` | `mongodb://localhost:27017/yourdb` |
| `backend/api/.env` | `JWT_SECRET` | `change_me` |
| `backend/api/.env` | `PORT` | `5000` |
| `frontend/.env` | `VITE_API_URL` | `http://localhost:5000` |
| `frontend/.env` | `VITE_ML_API_URL` | `http://localhost:8000` |

## License

This project is licensed under the MIT License — see [LICENSE](LICENSE) for details.
