# 🩺 SonoSmart — AI-Powered Ultrasound Scan Analysis & Medical Platform

[![Angular](https://img.shields.io/badge/Angular-19-DD0031?logo=angular)](https://angular.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?logo=typescript)](https://www.typescriptlang.org/)
[![Node.js](https://img.shields.io/badge/Node.js-v18%2B-339933?logo=node.js)](https://nodejs.org/)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.100%2B-009688?logo=fastapi)](https://fastapi.tiangolo.com/)
[![Express.js](https://img.shields.io/badge/Express.js-4.x-000000?logo=express)](https://expressjs.com/)
[![Python](https://img.shields.io/badge/Python-3.10%2B-3776AB?logo=python)](https://www.python.org/)
[![MongoDB](https://img.shields.io/badge/MongoDB-6.0%2B-47A248?logo=mongodb)](https://www.mongodb.com/)
[![YOLOv8](https://img.shields.io/badge/AI-YOLOv8-FF6F00?logo=ultralytics)](https://docs.ultralytics.com/)
[![Docker](https://img.shields.io/badge/Docker-Compose-2496ED?logo=docker)](https://www.docker.com/)
[![License](https://img.shields.io/badge/License-ISC-blue.svg)](LICENSE)

**SonoSmart** is an enterprise-grade, full-stack medical platform that combines **Computer Vision (YOLOv8)** and **Generative AI (Groq, Anthropic Claude, OpenAI GPT-4)** to automate ultrasound scan organ detection, streamline patient record management, and auto-generate comprehensive clinical reports for medical professionals and trainees.

---

## 📑 Table of Contents

- [Executive Summary](#-executive-summary)
- [Key Engineering Highlights](#-key-engineering-highlights)
- [System Architecture](#-system-architecture)
- [Core Platform Features](#-core-platform-features)
- [Tech Stack Overview](#-tech-stack-overview)
- [Repository Structure](#-repository-structure)
- [Prerequisites & Environment Setup](#-prerequisites--environment-setup)
- [Quick Start Guide](#-quick-start-guide)
  - [Option A: One-Command Docker Deployment (Recommended)](#option-a-one-command-docker-deployment-recommended)
  - [Option B: Local / Hybrid Development](#option-b-local--hybrid-development)
- [Port & Service Mapping](#-port--service-mapping)
- [Sub-System Documentation](#-sub-system-documentation)
- [Author & Contact](#-author--contact)
- [License](#-license)

---

## 🌟 Executive Summary

In ultrasound imaging workflows, clinicians manually inspect ultrasound scans, label anatomical structures, evaluate diagnostic findings, and write medical reports. This process can be time-consuming and subject to observational variability.

**SonoSmart** solves this by delivering an end-to-end automated clinical workflow:
1. **Automated Organ Identification**: Runs real-time computer vision inference on uploaded ultrasound scans to identify bounding boxes and organ labels.
2. **Generative Diagnostic Intelligence**: Leverages LLMs to draft structured medical observations, impressions, and recommendations tailored to the detected organs.
3. **Medical Record & QA Lifecycle**: Provides patient record management, scan histories, and dedicated Quality Assurance (QA) training modules for medical students and sonography trainees.

---

## 💡 Key Engineering Highlights

- 🧩 **Microservices Architecture**: Decoupled into four independent, domain-focused services communicating over lightweight REST APIs.
- 👁️ **Real-Time Vision Inference**: FastAPI backend serving a custom-trained **YOLOv8** deep learning model for ultrasound scan organ detection.
- 🤖 **Multi-Provider AI Pipeline**: Integrated support for **Groq LLaMA 3**, **Anthropic Claude**, and **OpenAI GPT-4** for fast, high-accuracy clinical report synthesis.
- ⚡ **Angular 19 Standalone Frontend**: Modern, responsive SPA utilizing Angular 19 standalone components, RxJS state management, dynamic UI dialogs, and a dark glassmorphic design system.
- 📄 **Dynamic Client-Side PDF Generation**: Embedded PDF export engine using `jsPDF` and `HTML2Canvas` to convert clinical data into standardized medical report PDFs.
- 🐳 **Full Containerization**: Complete multi-container orchestration with Docker and Docker Compose for zero-friction local and production deployments.

---

## 🏗️ System Architecture

```mermaid
flowchart TD
    subgraph Client Layer
        Web[Angular 19 SPA / Nginx Container]
    end

    subgraph API Gateway & Data Layer
        Web -->|HTTP / REST API| API[api-service :3000]
        API --> Auth[JWT Authentication & RBAC]
        API --> DB[(MongoDB Database :27017)]
    end

    subgraph AI & Inference Services
        API -->|REST| OrganService[organDetection-service :8000]
        API -->|REST| AIService[ai-service :9000]

        OrganService --> YOLO[YOLOv8 Deep Learning Model]
        AIService --> LLM[Groq / Anthropic Claude / GPT-4 APIs]
    end
```

### End-to-End Execution Flow

1. **Scan Upload**: Clinicians upload ultrasound images through the Angular web interface.
2. **Authentication & Gateway Routing**: `api-service` authenticates requests via JWT and stores scan metadata.
3. **Vision Model Inference**: The image is sent to `organDetection-service`, where the YOLOv8 neural network detects organs and returns confidence scores and bounding coordinates.
4. **LLM Clinical Report Synthesis**: `ai-service` accepts organ context and prompts generative AI models to construct structured diagnostic narratives.
5. **Interactive UI & PDF Export**: Results populate on the clinician dashboard, ready for editing, sign-off, or instant PDF downloading.

---

## 🚀 Core Platform Features

| Feature | Description |
| :--- | :--- |
| **Patient Profile Management** | Comprehensive CRUD tracking of patient details, medical histories, and associated diagnostic scans. |
| **Ultrasound Scan Analysis** | Interactive image viewer with bounding box overlay and organ identification powered by YOLOv8. |
| **AI Clinical Report Generator** | Instant draft generation of findings, diagnostic impression, and recommendations powered by Groq/Claude/GPT-4. |
| **Quality Assurance (QA) Sessions** | Dedicated trainee workflow allowing sonography students to perform manual evaluations and receive professional grading. |
| **PDF Report Exporter** | One-click PDF generation producing branded, print-ready medical report documents. |
| **Role-Based Access Control** | Distinct permission tiers for certified sonographers/radiologists versus training personnel. |

---

## 🛠️ Tech Stack Overview

### Frontend
- **Framework**: Angular 19 (Standalone Components)
- **Language**: TypeScript 5.7
- **Styling**: Vanilla CSS (Modern CSS variables, Glassmorphism, Dark mode theme)
- **State & Async**: RxJS
- **PDF Export**: jsPDF, HTML2Canvas

### Backend Microservices
- **API Gateway (`api-service`)**: Node.js, Express.js, Mongoose ORM, JWT Auth
- **AI Diagnostic Service (`ai-service`)**: Node.js, Express.js, Groq SDK, Anthropic API, OpenRouter
- **Organ Detection Service (`organDetection-service`)**: Python 3.10+, FastAPI, YOLOv8 (Ultralytics), OpenCV, Uvicorn
- **Database**: MongoDB 6.0

### DevOps & Infrastructure
- **Containerization**: Docker, Docker Compose
- **Web Server**: Nginx (Production static asset serving and reverse proxying)

---

## 📁 Repository Structure

```text
Sono-Smart/
├── README.md                      # Full-Stack Portfolio Documentation
├── LICENSE                        # ISC License
├── docker-compose.yml             # Full Multi-Container Docker Orchestration
├── frontend/                      # Angular 19 SPA Application
│   ├── README.md                  # Frontend Architecture & Specs
│   ├── Dockerfile                 # Multi-stage Angular build + Nginx
│   ├── src/                       # Components, Services, Guards & Interceptors
│   ├── package.json               # Dependencies
│   └── nginx.conf                 # Nginx production configuration
└── backend/                       # Microservices Platform
    ├── README.md                  # Microservices Architecture & Specs
    ├── docker-compose.yml         # Backend-only Docker Compose
    ├── api-service/               # API Gateway (Node.js/Express/MongoDB)
    ├── ai-service/                # Generative AI Report Engine (Node.js/LLM SDKs)
    └── organDetection-service/    # Vision Inference Engine (Python/FastAPI/YOLOv8)
```

---

## 🔑 Prerequisites & Environment Setup

Ensure the following tools are installed on your machine:

- **[Docker Desktop](https://www.docker.com/products/docker-desktop/)** (v20.10+ with Docker Compose)
- **[Node.js](https://nodejs.org/)** (v18+ or v20+) — *For local manual run*
- **[Python](https://www.python.org/)** (v3.10+) — *For local manual run*

### Environment Variables Configuration

Create the respective `.env` files before running the project:

#### 1. `backend/api-service/.env`
```env
PORT=3000
MONGO_URI=mongodb://mongodb:27017/sono_smart
JWT_SECRET=your_jwt_secret_key_here
ORGAN_DETECTION_API=http://organ-detection-service:8000
AI_SERVICE_URL=http://ai-service:9000
```

#### 2. `backend/ai-service/.env`
```env
PORT=9000
GROQ_API_KEY=your_groq_api_key
OPENROUTER_API_KEY=your_openrouter_api_key
ANTHROPIC_API_KEY=your_anthropic_api_key
```

#### 3. `backend/organDetection-service/.env`
```env
PORT=8000
MODEL_PATH=models/best.pt
```

---

## ⚡ Quick Start Guide

### Option A: One-Command Docker Deployment (Recommended)

To build and launch all 5 microservices simultaneously (Frontend, API Gateway, AI Service, Organ Detection Service, MongoDB):

```bash
# Clone the repository
git clone https://github.com/ChadithDissanayaka/Sono-Smart.git
cd Sono-Smart

# Build and start all services in containerized mode
docker compose up --build -d
```

Once launched, access the endpoints:
- 🌐 **Frontend Application**: `http://localhost`
- ⚙️ **API Gateway**: `http://localhost:3000`
- 🧠 **Organ Detection API Specs (Swagger)**: `http://localhost:8000/docs`
- 🤖 **AI Diagnostic Service**: `http://localhost:9000`

To tear down all containers:
```bash
docker compose down
```

---

### Option B: Local / Hybrid Development

#### 1. Start Backend Platform via Docker
```bash
cd backend
docker compose up --build
```

#### 2. Start Frontend Dev Server
```bash
cd frontend
npm install
npm start
```
Navigate to `http://localhost:4200` in your web browser.

---

## 📊 Port & Service Mapping

| Service Name | Container Name | Host Port | Container Port | Health/Status Check |
| :--- | :--- | :--- | :--- | :--- |
| **Frontend Web App** | `sonosmart-frontend` | `80` | `80` | `http://localhost/` |
| **API Gateway** | `sonosmart-api-service` | `3000` | `3000` | `http://localhost:3000/` |
| **Organ Detection Service** | `sonosmart-organ-detection` | `8000` | `8000` | `http://localhost:8000/docs` |
| **AI Diagnostic Service** | `sonosmart-ai-service` | `9000` | `9000` | `http://localhost:9000/health` |
| **MongoDB Database** | `sonosmart-mongodb` | `27017` | `27017` | `mongodb://localhost:27017` |

---

## 📚 Sub-System Documentation

For detailed technical specifications of specific sub-systems:
- 📖 [Frontend Documentation](https://github.com/ChadithDissanayaka/Sono-Smart/tree/main/frontend)
- 📖 [Backend Microservices Documentation](https://github.com/ChadithDissanayaka/Sono-Smart/tree/main/backend)

---

## 👤 Author & Contact

**Chadith Dissanayaka**
- 🐙 **GitHub**: [@ChadithDissanayaka](https://github.com/ChadithDissanayaka)

---

## 📄 License

This project is licensed under the [ISC License](LICENSE) — see the [LICENSE](LICENSE) file for details.
