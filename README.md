# RADIPRIOR // INTELLIGENCE COMMAND

> **PCC 2026 Hackathon AI Medical Imaging Triage Platform**  
> *AI-assisted triage prototype — not for clinical diagnosis.*

---

## ⚡ Project Overview

Radiology departments receive high volumes of imaging studies daily. Studies enter traditional queues in first-in-first-out (FIFO) order, leaving radiologists to review cases sequentially. Critical findings (such as pneumothorax, acute pleural effusion, or pulmonary edema) can remain buried behind routine studies, delaying early medical intervention.

**RADIPRIOR** is an AI-assisted imaging triage command center that:
1. Analyzes chest radiographs using PyTorch neural networks.
2. Identifies clinical findings and confidence percentages.
3. Computes transparent, multi-factor urgency scores.
4. Automatically re-orders the radiology worklist to surface critical cases first.
5. Synthesizes Grad-CAM visual attention heatmaps for explainable model interpretability.

---

## 🛠 Features

- **Prioritized Worklist Queue**: Auto-sorts active radiology studies by urgency score.
- **Cinematic AI Inference Pipeline**: 6-stage animated analysis sequence (*Uploading -> Preprocessing -> PyTorch Inference -> Finding Analysis -> Urgency Calculation -> Queue Prioritization*).
- **Grad-CAM Visual Attention Heatmap**: Side-by-side dual image viewer displaying original chest radiograph vs. AI attention overlay with scanning beam animation.
- **Signature "EXECUTE AI TRIAGE" Mode**: Parallel inference sweep re-ordering 30 clinical studies in real-time with smooth layout animations.
- **Workflow Impact Simulation**: Side-by-side FIFO queue vs. AI-prioritized queue comparison highlighting an **87% simulated time-to-priority reduction** (23 min -> 3 min).
- **Analytics & Command Center Dashboard**: Interactive Recharts visualizations for priority distribution, urgency histogram, AI confidence spread, and queue speedups.
- **Live System Status & Activity Feed**: Real-time operational checks (`● AI ENGINE`, `● IMAGE PIPELINE`, `● PRIORITY ENGINE`) and dynamic activity log feed.

---

## 🏗 Architecture

```
[ Chest X-Ray (JPG/PNG) ]
           │
           ▼
[ FastAPI Multipart Ingestion ] ────► [ Image Preprocessing (224x224 Normalize) ]
                                                    │
                                                    ▼
[ Grad-CAM Heatmap Overlay ] ◄───────────── [ PyTorch ResNet18 Model ]
           │                                        │
           ▼                                        ▼
[ Multi-Factor Urgency Engine ] ◄── [ Finding Confidence Probability ]
  (70% AI + 20% Severity + 10% Wait)
           │
           ▼
[ Prioritized Worklist Queue ] ────► [ React Tactical Command Center HUD ]
```

---

## 💻 Local Setup Instructions

### Prerequisites
- Node.js v18+ & npm
- Python 3.10+

### 1. Backend Setup

```bash
cd backend

# Option A: Run directly
python main.py

# Option B: Or with virtual environment
python -m venv venv
# On Windows: venv\Scripts\activate
# On Linux/macOS: source venv/bin/activate
pip install -r requirements.txt
uvicorn main:app --host 0.0.0.0 --port 8000 --reload
```
- API URL: `http://localhost:8000`
- Swagger Docs: `http://localhost:8000/docs`
- Health Check: `http://localhost:8000/health`

### 2. Frontend Setup

```bash
cd frontend

npm install
npm run dev
```
- Local App URL: `http://localhost:5173`

---

## 🔑 Environment Variables

### Frontend (`frontend/.env`)
| Variable | Description | Default (Local) | Example (Production) |
| :--- | :--- | :--- | :--- |
| `VITE_API_URL` | Base URL of the FastAPI backend API | `http://localhost:8000` | `https://radiprior-api.onrender.com` |

### Backend (`backend/.env`)
| Variable | Description | Default (Local) | Example (Production) |
| :--- | :--- | :--- | :--- |
| `PORT` | Port for the Uvicorn web server | `8000` | `10000` |
| `ALLOWED_ORIGINS` | Comma-separated list of allowed CORS origins | `*` | `https://radiprior.vercel.app` |

---

## 🌐 Public Deployment Guide

### A. Deploy Backend to Render

1. Push your code repository to **GitHub**.
2. Log into [Render Dashboard](https://dashboard.render.com/) and click **New +** -> **Web Service**.
3. Connect your GitHub repository.
4. Set the following settings:
   - **Root Directory**: `backend`
   - **Environment**: `Python`
   - **Build Command**: `pip install -r requirements.txt`
   - **Start Command**: `uvicorn main:app --host 0.0.0.0 --port $PORT`
5. Add Environment Variables:
   - `PORT`: `10000`
   - `ALLOWED_ORIGINS`: `https://YOUR-FRONTEND.vercel.app` (or `*`)
6. Click **Create Web Service**. Note your backend URL (e.g. `https://radiprior-api.onrender.com`).
7. Verify health check: `https://radiprior-api.onrender.com/health` returning `{"status": "ok", "service": "radiprior-api"}`.

### B. Deploy Frontend to Vercel

1. Log into [Vercel Dashboard](https://vercel.com/) and click **Add New...** -> **Project**.
2. Import your GitHub repository.
3. Set the following settings:
   - **Framework Preset**: `Vite`
   - **Root Directory**: `frontend`
4. Expand **Environment Variables** and add:
   - `VITE_API_URL`: `https://radiprior-api.onrender.com` (Your deployed Render backend URL)
5. Click **Deploy**. Your Vercel frontend will build and launch at `https://YOUR-FRONTEND.vercel.app`.

---

## 🎯 Demo Instructions for Hackathon Judges

1. Open `https://YOUR-FRONTEND.vercel.app`.
2. Notice the live tactical clock and the 30 clinical studies populated in the **Prioritized Worklist**.
3. Click **"EXECUTE AI TRIAGE"** on the top header to trigger the signature parallel inference scanning beam and watch the worklist table rows physically reorder into their priority sequence.
4. Click **"Inspect"** on `RAD-2026-08142` to view the side-by-side dual viewer showing the original radiograph alongside the **Grad-CAM visual attention heatmap overlay** and animated urgency score ring.
5. Click **"Analyze Study"** to upload any custom chest X-ray image (JPG/PNG) and experience the 6-stage cinematic AI analysis sequence.
6. Navigate to **Workflow Impact** to inspect the simulated 87% time-to-priority reduction (23 min -> 3 min) and **Analytics** for charts.

---

## ⚠️ Limitations & Clinical Safety Disclaimer

> **IMPORTANT**: RADIPRIOR is an AI-assisted triage prototype developed strictly for demonstration and workflow optimization research. It is **NOT** a clinical diagnostic system and does **NOT** replace a qualified radiologist or clinician. Final diagnostic decisions must always be made by a licensed healthcare professional.
