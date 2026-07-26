# 🩺 Sono-Smart Full-Stack AI Medical Platform

[![Angular](https://img.shields.io/badge/Angular-19-DD0031?logo=angular)](https://angular.dev/)
[![Node.js](https://img.shields.io/badge/Node.js-v18%2B-339933?logo=node.js)](https://nodejs.org/)
[![Python](https://img.shields.io/badge/Python-3.10%2B-3776AB?logo=python)](https://www.python.org/)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.100%2B-009688?logo=fastapi)](https://fastapi.tiangolo.com/)
[![Express.js](https://img.shields.io/badge/Express.js-4.x-000000?logo=express)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-6.0%2B-47A248?logo=mongodb)](https://www.mongodb.com/)
[![YOLOv8](https://img.shields.io/badge/AI-YOLOv8-FF6F00?logo=ultralytics)](https://docs.ultralytics.com/)
[![Docker](https://img.shields.io/badge/Docker-Compose-2496ED?logo=docker)](https://www.docker.com/)

**Sono-Smart** is an end-to-end, enterprise-grade AI-assisted ultrasound scan analysis platform. It provides automated organ detection (via computer vision), intelligent clinical report generation (via LLMs), patient diagnostic management, and a modern web interface for clinicians and medical personnel.

---

## 📑 Table of Contents

- [Architecture Overview](#-architecture-overview)
- [Platform Components](#-platform-components)
- [Repository Structure](#-repository-structure)
- [Prerequisites](#-prerequisites)
- [Environment Configuration](#-environment-configuration)
- [Quick Start Guide](#-quick-start-guide)
  - [Option A: One-Command Docker Compose (Recommended)](#option-a-one-command-docker-compose-recommended)
  - [Option B: Hybrid / Local Development](#option-b-hybrid--local-development)
- [Port & Service Mapping](#-port--service-mapping)
- [Sub-System Documentation](#-sub-system-documentation)
- [License](#-license)

---

## 🏗️ Architecture Overview

The system is designed with a decoupled microservice architecture:

```mermaid
flowchart TD
    subgraph Frontend Layer
        Web[Angular 19 Single Page App / Nginx Container]
    end

    subgraph API Gateway & Core Backend
        Web -->|HTTP / REST API| API[api-service :3000]
        API --> Auth[JWT Authentication]
        API --> DB[(MongoDB Database :27017)]
    end

    subgraph AI & Computer Vision Services
        API -->|REST| OrganService[organDetection-service :8000]
        API -->|REST| AIService[ai-service :9000]

        OrganService --> YOLO[YOLOv8 Deep Learning Model]
        AIService --> LLM[Groq / Anthropic / OpenRouter APIs]
    end
```

### Data Flow
1. **Clinician Upload**: User uploads an ultrasound image through the Angular Web Portal.
2. **Gateway Processing**: `api-service` verifies user authentication and routes the image payload.
3. **Organ Detection**: `organDetection-service` runs YOLOv8 model inference to identify bounding boxes and organ labels.
4. **Clinical AI Report**: `ai-service` formats context and generates structured diagnostic insights using medical LLM models.
5. **Storage & View**: Results are saved to MongoDB and displayed interactively on the frontend with exportable PDF options.

---

## 🧩 Platform Components

| Component | Responsibility | Tech Stack | Port |
| :--- | :--- | :--- | :--- |
| **Frontend** | Interactive Web Interface for clinicians, diagnostic dashboards, PDF exports | Angular 19, RxJS, HTML2Canvas, jsPDF, Nginx | `80` (Docker) / `4200` (Dev) |
| **`api-service`** | Primary REST Gateway, Auth, Patient records, Mongoose ORM, Service orchestration | Node.js, Express, MongoDB, JWT | `3000` |
| **`organDetection-service`** | Deep Learning inference engine for ultrasound scan organ detection | Python 3, FastAPI, YOLOv8, OpenCV | `8000` |
| **`ai-service`** | Generative AI integration for medical text evaluation and clinical report generation | Node.js, Express, Groq SDK, Claude/OpenRouter | `9000` |
| **MongoDB** | Primary NoSQL Database for user credentials, patient records, and scan history | MongoDB 6.0 | `27017` |

---

## 📁 Repository Structure

```text
Sono-Smart/
├── README.md                      # Root Full-Stack Documentation
├── docker-compose.yml             # Global Multi-Container Orchestration
├── frontend/                      # Frontend Application
│   ├── README.md                  # Frontend Documentation
│   ├── Dockerfile                 # Multi-stage Angular build + Nginx
│   ├── src/                       # Angular App components, services & state
│   ├── package.json               # Dependencies
│   └── nginx.conf                 # Nginx proxy configuration
└── backend/                       # Backend Microservices Platform
    ├── README.md                  # Backend Microservices Documentation
    ├── docker-compose.yml         # Backend-only Docker compose configuration
    ├── api-service/               # Main REST API Gateway (Node.js/Express)
    ├── ai-service/                # AI Diagnostic Generation Service (Node.js)
    └── organDetection-service/    # Vision Inference Engine (Python/FastAPI/YOLOv8)
```

---

## 📋 Prerequisites

Ensure you have the following installed on your machine:

- [Docker Desktop](https://www.docker.com/products/docker-desktop/) (v20.10+) with Docker Compose
- [Node.js](https://nodejs.org/) (v18+ or v20+) — *For local development*
- [Python](https://www.python.org/) (v3.10+) — *For local development*
- [Angular CLI](https://angular.dev/tools/cli) (`npm i -g @angular/cli`) — *For local development*

---

## 🔑 Environment Configuration

Create the required environment files for each microservice before launching:

### 1. `backend/api-service/.env`
```env
PORT=3000
MONGO_URI=mongodb://mongodb:27017/sono_smart
JWT_SECRET=your_jwt_secret_key_here
ORGAN_DETECTION_API=http://organ-detection-service:8000
AI_SERVICE_URL=http://ai-service:9000
```

### 2. `backend/ai-service/.env`
```env
PORT=9000
GROQ_API_KEY=your_groq_api_key
OPENROUTER_API_KEY=your_openrouter_api_key
ANTHROPIC_API_KEY=your_anthropic_api_key
```

### 3. `backend/organDetection-service/env`
```env
PORT=8000
MODEL_PATH=models/best.pt
```

---

## 🚀 Quick Start Guide

### Option A: One-Command Docker Compose (Recommended)

To build and launch all 5 containers (Frontend, API Gateway, AI Service, Organ Detection, MongoDB) simultaneously from the project root:

```bash
# Clone the repository
git clone https://github.com/ChadithDissanayaka/Sono-Smart.git
cd Sono-Smart

# Build and start all services in detached mode
docker compose up --build -d
```

Once running, access:
- 🌐 **Frontend Application**: `http://localhost`
- ⚙️ **API Gateway**: `http://localhost:3000`
- 🧠 **Organ Detection API Specs**: `http://localhost:8000/docs`
- 🤖 **AI Service**: `http://localhost:9000`

To stop all running services:
```bash
docker compose down
```

---

### Option B: Hybrid / Local Development

If you prefer to run services manually for development:

#### 1. Start Backend Services (via Docker Compose)
```bash
cd backend
docker compose up --build
```

#### 2. Start Frontend (Angular Dev Server)
```bash
cd frontend
npm install
npm start
```
Access the dev portal at `http://localhost:4200`.

---

## 📊 Port & Service Mapping

| Container / Service Name | Host Port | Container Port | Status Check |
| :--- | :--- | :--- | :--- |
| `sonosmart-frontend` | `80` | `80` | `http://localhost/` |
| `sonosmart-api-service` | `3000` | `3000` | `http://localhost:3000/` |
| `sonosmart-organ-detection` | `8000` | `8000` | `http://localhost:8000/docs` |
| `sonosmart-ai-service` | `9000` | `9000` | `http://localhost:9000/health` |
| `sonosmart-mongodb` | `27017` | `27017` | `mongodb://localhost:27017` |

---

## 📚 Sub-System Documentation

For detailed information regarding specific areas of the application:
- 📖 [Frontend Documentation](file:///d:/Projects/Sono-Smart/frontend/README.md)
- 📖 [Backend Microservices Documentation](file:///d:/Projects/Sono-Smart/backend/README.md)

---

## 📄 License

This project is licensed under the ISC License.
