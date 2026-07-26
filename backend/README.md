# 🩺 Sono-Smart Backend Microservices Platform

[![Node.js Version](https://img.shields.io/badge/Node.js-v18%2B-brightgreen?logo=node.js)](https://nodejs.org/)
[![Python Version](https://img.shields.io/badge/Python-3.10%2B-blue?logo=python)](https://www.python.org/)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.100%2B-009688?logo=fastapi)](https://fastapi.tiangolo.com/)
[![Express.js](https://img.shields.io/badge/Express.js-4.x-lightgrey?logo=express)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-6.0%2B-green?logo=mongodb)](https://www.mongodb.com/)
[![YOLOv8](https://img.shields.io/badge/AI-YOLOv8-FF6F00?logo=ultralytics)](https://docs.ultralytics.com/)
[![Docker](https://img.shields.io/badge/Docker-Ready-2496ED?logo=docker)](https://www.docker.com/)
[![License](https://img.shields.io/badge/License-ISC-blue.svg)](LICENSE)

An enterprise-grade, multi-service backend platform powering **Sono-Smart** — an AI-assisted ultrasound scan analysis, organ detection, patient management, and automated diagnostic report generation system.

---

## 📑 Table of Contents

- [Overview & Architecture](#-overview--architecture)
- [Microservices Breakdown](#-microservices-breakdown)
- [Technology Stack](#-technology-stack)
- [Project Directory Structure](#-project-directory-structure)
- [Prerequisites](#-prerequisites)
- [Environment Configuration](#-environment-configuration)
- [Installation & Local Setup](#-installation--local-setup)
- [API Reference & Endpoints](#-api-reference--endpoints)
  - [API Gateway (`api-service`)](#1-api-service-port-3000)
  - [Organ Detection Service (`organDetection-service`)](#2-organdetection-service-port-8000)
  - [AI Integration Service (`ai-service`)](#3-ai-service-port-9000)
- [Database Models](#-database-models)
- [Docker & Containerization](#-docker--containerization)
- [Security & Production Readiness](#-security--production-readiness)
- [Troubleshooting](#-troubleshooting)
- [License](#-license)

---

## 🏗️ Overview & Architecture

Sono-Smart backend is designed around a decoupled, microservices-oriented architecture:

```mermaid
flowchart TD
    Client[Web Frontend / Mobile App] -->|HTTPS / REST API| API[api-service :3000]
    
    subgraph Core Monolith API Gateway
        API --> Auth[JWT Authentication & Authorization]
        API --> PatientDB[(MongoDB Database)]
        API --> Middleware[50MB Base64 Body Parser]
    end

    subgraph AI & Computer Vision Microservices
        API -->|HTTP REST| OrganService[organDetection-service :8000]
        API -->|HTTP REST| AIService[ai-service :9000]
        
        OrganService --> YOLO[YOLOv8 Deep Learning Model]
        AIService --> LLM[Groq / OpenRouter / Anthropic / OpenAI APIs]
    end
```

### Key Data Flow
1. **Ultrasound Scan Upload**: Client submits base64-encoded ultrasound scans to `api-service` (`:3000`).
2. **Organ Detection**: `api-service` dispatches scan payloads to `organDetection-service` (`:8000`), where a trained **YOLOv8** model identifies targeted organs and returns confidence scores.
3. **Medical AI Diagnostics**: `api-service` queries `ai-service` (`:9000`) for advanced diagnostic reasoning, generating clinical insights via **Groq/Claude/GPT** models.
4. **Report & Patient Storage**: Results are aggregated, persisted into **MongoDB**, and formatted for clinician review.

---

## 🧩 Microservices Breakdown

| Service Name | Primary Responsibility | Port | Tech Stack |
| :--- | :--- | :--- | :--- |
| **`api-service`** | Primary REST Gateway, User Auth, Patient Management, Report Persistence, Service Orchestration | `3000` | Node.js, Express, MongoDB (Mongoose), JWT |
| **`organDetection-service`** | Computer Vision inference on ultrasound images for automated organ identification | `8000` | Python 3, FastAPI, Uvicorn, YOLOv8, OpenCV |
| **`ai-service`** | Generative AI integration for medical text analysis & clinical report generation | `9000` | Node.js, Express, Groq SDK, OpenRouter SDK, Anthropic SDK |

---

## 🛠️ Technology Stack

- **Core Runtime**: Node.js (v18+), Python (3.10+)
- **Web Frameworks**: Express.js, FastAPI
- **Database & ORM/ODM**: MongoDB, Mongoose
- **Computer Vision & ML**: YOLOv8 (Ultralytics), PyTorch, OpenCV Headless, NumPy
- **Generative AI Providers**: Groq (`llama-3`), OpenRouter, Anthropic Claude, OpenAI GPT
- **Authentication**: JSON Web Tokens (JWT), Bcrypt password hashing
- **Deployment & Tooling**: Docker, Nodemon, Uvicorn, Log4js

---

## 📁 Project Directory Structure

```text
backend/
├── README.md                       # Root Project Documentation
├── api-service/                    # Main Gateway & Core REST API
│   ├── config/                     # Database connection & system configs
│   ├── src/
│   │   ├── controllers/            # Request handlers (Auth, Scan, Patient, Report, Quiz)
│   │   ├── middleware/             # Auth JWT protection & Global Error Handler
│   │   ├── models/                 # Mongoose Data Schemas (User, Patient, Report, etc.)
│   │   ├── routes/                 # API Versioned Router Definitions (v1)
│   │   ├── utils/                  # Downstream microservice HTTP clients
│   │   └── server.js               # Express application entry point
│   ├── dockerfile                  # Docker image build configuration
│   ├── package.json
│   └── .env                        # Environment configuration
│
├── organDetection-service/         # YOLOv8 Vision Inference Microservice
│   ├── models/                     # Trained YOLO weight files (.pt)
│   ├── main.py                     # FastAPI app definition & Lifespan handler
│   ├── model.py                    # PyTorch / YOLO model loading logic
│   ├── organDetection.py           # Image preprocessing & vision inference
│   ├── routes.py                   # FastAPI endpoint definitions
│   ├── run.py                      # Uvicorn server launcher
│   ├── requirements.txt            # Python dependency requirements
│   └── env                         # Environment variables
│
└── ai-service/                     # LLM Generative AI Microservice
    ├── controllers/                # Handlers for Groq, Claude & GPT API calls
    ├── routes/                     # Router definitions (/api/ai/claude, /api/ai/gpt)
    ├── index.js                    # Express app entry point
    ├── package.json
    └── .env                        # Environment configuration
```

---

## 📋 Prerequisites

Ensure you have the following installed on your machine before setup:

- **Node.js**: `v18.x` or higher ([Download](https://nodejs.org/))
- **Python**: `v3.10.x` or higher ([Download](https://www.python.org/))
- **MongoDB**: `v6.0` or higher running locally on port `27017` or a MongoDB Atlas URI ([Download](https://www.mongodb.com/try/download/community))
- **Docker Desktop** *(Optional, for containerized execution)* ([Download](https://www.docker.com/products/docker-desktop/))

---

## ⚙️ Environment Configuration

Each microservice relies on its own `.env` configuration file.

### 1. `api-service/.env`
Create or update `backend/api-service/.env`:
```env
# Server Configuration
PORT=3000
NODE_ENV=development

# Database
MONGO_URI=mongodb://127.0.0.1:27017/sono_smart

# JWT Configuration
JWT_SECRET=your_super_secret_jwt_key_here
JWT_EXPIRE=7d

# Downstream Microservices
ORGAN_DETECTION_API=http://localhost:8000
AI_SERVICE_URL=http://localhost:9000
AI_TIMEOUT_MS=30000
```

### 2. `organDetection-service/env`
Create or update `backend/organDetection-service/env`:
```env
PORT=8000
MODEL_PATH=models/best.pt
```

### 3. `ai-service/.env`
Create or update `backend/ai-service/.env`:
```env
PORT=9000
GROQ_API_KEY=your_groq_api_key
OPENROUTER_API_KEY=your_openrouter_api_key
ANTHROPIC_API_KEY=your_anthropic_api_key
```

---

## 🚀 Installation & Local Setup

### Step 1: Clone the Repository
```bash
git clone https://github.com/ChadithDissanayaka/Sono-Smart.git
cd Sono-Smart/backend
```

### Step 2: Start `organDetection-service` (Python / FastAPI)
```bash
cd organDetection-service

# Create virtual environment
python -m venv venv

# Activate virtual environment
# Windows (PowerShell):
.\venv\Scripts\Activate.ps1
# Linux/macOS:
source venv/bin/activate

# Install Python dependencies
pip install -r requirements.txt

# Start the service
python run.py
```
> **Verification**: `organDetection-service` will run on [http://localhost:8000](http://localhost:8000). Check health at [http://localhost:8000/health](http://localhost:8000/health).

---

### Step 3: Start `ai-service` (Node.js / Express)
Open a new terminal window:
```bash
cd backend/ai-service

# Install dependencies
npm install

# Start in development mode
npm run dev
```
> **Verification**: `ai-service` will run on [http://localhost:9000](http://localhost:9000). Check health at [http://localhost:9000/health](http://localhost:9000/health).

---

### Step 4: Start `api-service` (Node.js / Express Gateway)
Open a third terminal window:
```bash
cd backend/api-service

# Install dependencies
npm install

# Start in development mode
npm run server
```
> **Verification**: `api-service` will run on [http://localhost:3000](http://localhost:3000). Check health at [http://localhost:3000/api/health](http://localhost:3000/api/health).

---

## 📡 API Reference & Endpoints

### 1. Gateway API (`api-service` - Port 3000)

#### 🔐 Authentication Routes (`/api/auth`)
| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :---: |
| `POST` | `/api/auth/register` | Register a new user | ❌ |
| `POST` | `/api/auth/login` | Authenticate user & return JWT token | ❌ |
| `GET` | `/api/auth/me` | Fetch current user profile | ✅ |

#### 👤 Patient Management (`/api/patients`)
| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :---: |
| `GET` | `/api/patients` | Retrieve list of patients | ✅ |
| `POST` | `/api/patients` | Create new patient profile | ✅ |
| `GET` | `/api/patients/:id` | Get patient details by ID | ✅ |

#### 📷 Scan & Organ Detection (`/api/scan`)
| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :---: |
| `POST` | `/api/scan/detect-organs` | Submit base64 scan to `organDetection-service` | ✅ |
| `POST` | `/api/scan/results` | Save scan processing result | ✅ |
| `GET` | `/api/scan/results` | Fetch stored scan records | ✅ |
| `GET` | `/api/scan/results/:id` | Fetch specific scan record | ✅ |

#### 📑 Patient Diagnostic Reports (`/api/reports`)
| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :---: |
| `POST` | `/api/reports` | Create & store patient medical report | ✅ |
| `GET` | `/api/reports` | Get all generated reports | ✅ |
| `GET` | `/api/reports/:id` | Get report by ID | ✅ |
| `POST` | `/api/reports/ai/claude` | Generate report via Claude AI model | ✅ |
| `POST` | `/api/reports/ai/gpt` | Generate report via GPT/Groq AI model | ✅ |

#### 🏥 Health Check (`/api/health`)
```http
GET /api/health
```
**Response Sample**:
```json
{
  "status": "healthy",
  "message": "SonoSmart API is running",
  "database": {
    "status": "connected",
    "connection": "127.0.0.1"
  }
}
```

---

### 2. Organ Detection Service (`organDetection-service` - Port 8000)

#### `POST /detect-organs`
Analyzes ultrasound images and predicts organ labels.

**Request Body**:
```json
{
  "imageData": "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD..."
}
```

**Response Sample**:
```json
{
  "success": true,
  "detectedOrgan": "Kidney",
  "confidence": 0.942
}
```

---

### 3. AI Service (`ai-service` - Port 9000)

#### `POST /api/ai/claude` & `POST /api/ai/gpt`
Generates structured clinical summaries and diagnostic recommendations.

**Request Body**:
```json
{
  "prompt": "Analyze ultrasound findings: Organ detected - Kidney, abnormal mass in upper pole..."
}
```

---

## 🗄️ Database Models

`api-service` connects to MongoDB and manages the following primary schemas:

- **User**: User credentials, roles, email, hashed passwords (bcrypt).
- **Patient**: Patient metadata, medical history, age, gender, identifier.
- **ScanResult**: Raw ultrasound scan metadata, base64 data/URL, detected organ, confidence rating.
- **PatientReport**: Aggregated diagnostic analysis, clinician notes, AI generated summary, status.
- **Quiz**: Training module content for ultrasound diagnostic evaluation.

---

## 🐳 Docker & Containerization

All 3 backend services and MongoDB are fully containerized and can be launched together using **Docker Compose**.

### Option A: Run Entire Stack via Docker Compose (Recommended)

To build and start all 4 containers (`mongodb`, `organ-detection-service`, `ai-service`, and `api-service`) in detached mode:

```bash
# Navigate to backend directory
cd backend

# Build and start all services
docker compose up --build -d
```

To stop all services:
```bash
docker compose down
```

---

### Option B: Build & Run Individual Service Containers

#### 1. `api-service` (Node.js API Gateway)
```bash
cd backend/api-service
docker build -t sonosmart-api-service:latest .
docker run -d -p 3000:3000 --env-file .env --name sonosmart-api sonosmart-api-service:latest
```

#### 2. `organDetection-service` (Python / FastAPI YOLOv8)
```bash
cd backend/organDetection-service
docker build -t sonosmart-organ-detection:latest .
docker run -d -p 8000:8000 --name sonosmart-organ sonosmart-organ-detection:latest
```

#### 3. `ai-service` (Node.js / Express AI)
```bash
cd backend/ai-service
docker build -t sonosmart-ai-service:latest .
docker run -d -p 9000:9000 --env-file .env --name sonosmart-ai sonosmart-ai-service:latest
```

---

## 🔒 Security & Production Readiness

- **Payload Limits**: `api-service` is configured with express body limit set to **`50mb`** to support high-resolution base64 encoded ultrasound image payloads.
- **CORS Protection**: Access limits configured for trusted frontend origins.
- **JWT Authorization**: Endpoints utilize bearer token authentication (`Authorization: Bearer <token>`).
- **Database Safety**: MongoDB connections implement timeouts and sanitized Mongoose queries.

---

## 🧪 Troubleshooting

| Issue | Cause | Solution |
| :--- | :--- | :--- |
| `EADDRINUSE: port 3000` | Port 3000 is occupied | Terminate existing Node processes or change `PORT` in `.env`. |
| `Downstream service error` | `organDetection-service` or `ai-service` isn't running | Verify FastAPI (`:8000`) and AI Express (`:9000`) are active. |
| `PayloadTooLargeError` | Body size exceeded default | `api-service` increases body parsing limits to `50MB`. Ensure client payloads remain below 50MB. |
| `PyTorch / OpenCV missing` | Virtualenv missing dependencies | Re-run `pip install -r requirements.txt` within active virtualenv. |

---

## 📜 License

This project is licensed under the **ISC License**. Refer to individual package configuration files for details.
