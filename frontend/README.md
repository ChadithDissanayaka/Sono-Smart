# 🏥 SonoSmart — Frontend

> **SonoSmart** is a modern, web-based Medical Ultrasound & Sonography Management System built with Angular 19. Designed for medical professionals, it provides seamless patient record management, scan visualization, quality assurance session tracking, and automated PDF medical report generation.

[![Angular](https://img.shields.io/badge/Angular-19.2-DD0031?style=for-the-badge&logo=angular&logoColor=white)](https://angular.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![RxJS](https://img.shields.io/badge/RxJS-7.8-B7178C?style=for-the-badge&logo=reactivex&logoColor=white)](https://rxjs.dev/)
[![License](https://img.shields.io/badge/License-MIT-green.svg?style=for-the-badge)](LICENSE)

---

## 📌 Table of Contents

- [Overview](#-overview)
- [Key Features](#-key-features)
- [Tech Stack](#-tech-stack)
- [Project Architecture](#-project-architecture)
- [Prerequisites](#-prerequisites)
- [Getting Started](#-getting-started)
- [Available Scripts](#-available-scripts)
- [Environment Configuration](#-environment-configuration)
- [Testing](#-testing)
- [Building & Deployment](#-building--deployment)
- [Contributing](#-contributing)
- [License](#-license)

---

## 🩺 Overview

**SonoSmart** streamlines clinical workflows for ultrasound practitioners, clinics, and diagnostic centers. The frontend application interfaces with backend API services to deliver a fast, responsive, and secure user experience for sonographers, radiologists, and healthcare administrators.

---

## ✨ Key Features

- 🔐 **Authentication & Authorization**: Secure login, user registration, role-based access controls, and protected route guards.
- 📋 **Patient Management**: Centralized management of patient records, demographics, and clinical history.
- 🔍 **Ultrasound Scan Handling**: Upload, store, and view ultrasound scan images linked directly to patient profiles.
- ❓ **Quality Assurance (QA) Sessions**: Integrated QA workflow tracking to maintain diagnostic consistency and accuracy.
- 📊 **Automated Report Generation**: High-fidelity medical report rendering and PDF export powered by `html2canvas` & `jspdf`.
- 🎨 **Modern Responsive UI**: Built with Angular Standalone Components, reactive signals, and modular CSS design systems.

---

## 🛠️ Tech Stack

| Technology | Version / Tool | Purpose |
| :--- | :--- | :--- |
| **Framework** | [Angular 19.2](https://angular.dev/) | Single Page Application framework (Standalone Components) |
| **Language** | [TypeScript 5.7](https://www.typescriptlang.org/) | Type-safe JavaScript application logic |
| **State & Async** | [RxJS 7.8](https://rxjs.dev/) | Reactive stream and event management |
| **PDF Export** | `jspdf` & `html2canvas` | Client-side report capture and PDF document compilation |
| **Unit Testing** | Karma & Jasmine | Component and service unit testing suite |
| **Build Tool** | Angular CLI / Vite | Local dev server compilation & production bundling |

---

## 🏗️ Project Architecture

The project follows a **Feature-First / Clean Modular Architecture**:

```
src/app/
├── core/                   # Singleton services, guards, interceptors, & error handling
│   ├── errors/             # Global error handling
│   ├── guards/             # Route authentication and access guards
│   ├── interceptors/       # HTTP interceptors (Auth token, error catching)
│   └── services/           # Application-wide core services (Notification, Alert, Cookie, Loading)
├── features/               # Domain-specific feature modules
│   ├── auth/               # Login, registration, password management
│   ├── patients/           # Patient records and demographic management
│   ├── qa/                 # Quality Assurance session workflows
│   ├── reports/            # Medical report generation & PDF export
│   └── scans/              # Ultrasound scan visualization & upload
├── infrastructure/         # External API services & environment configs
│   ├── api/                # API HTTP clients & DTO schemas
│   └── environment/        # Environment configurations (Development, Production)
├── layout/                 # Page shell layouts (Navigation, Home Page, 404 Not Found)
└── shared/                 # Reusable UI components, pipes, directives, & utility helpers
```

---

## 📋 Prerequisites

Before getting started, ensure your environment meets the following requirements:

- **Node.js**: `v18.x` or `v20.x` (LTS recommended)
- **npm**: `v9.x` or higher
- **Angular CLI**: `v19.x` (install globally via `npm i -g @angular/cli`)

---

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/ChadithDissanayaka/Sono-Smart.git
cd Sono-Smart/frontend
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment

Verify or update the API endpoint settings in [`src/app/infrastructure/environment/environment.ts`](file:///d:/Projects/Sono-Smart/frontend/src/app/infrastructure/environment/environment.ts):

```typescript
export const environment = {
  production: false,
  apiBaseUrl: 'http://localhost:3000/api', // Backend API endpoint
};
```

### 4. Start Development Server

```bash
npm start
```

Open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any source file.

---

## 📜 Available Scripts

In the project directory, you can run the following commands:

| Command | Description |
| :--- | :--- |
| `npm start` | Launches the local dev server on `http://localhost:4200/` |
| `npm run build` | Compiles production assets into the `dist/` directory |
| `npm run watch` | Builds the project in development mode with active file watching |
| `npm test` | Executes unit tests via Karma & Jasmine runner |
| `ng generate component <name>` | Generates a new Angular standalone component |

---

## ⚙️ Environment Configuration

Environment files are located in [`src/app/infrastructure/environment/`](file:///d:/Projects/Sono-Smart/frontend/src/app/infrastructure/environment/):

- **Development**: [`environment.ts`](file:///d:/Projects/Sono-Smart/frontend/src/app/infrastructure/environment/environment.ts)
- **Production**: [`environment.production.ts`](file:///d:/Projects/Sono-Smart/frontend/src/app/infrastructure/environment/environment.production.ts)

To run a production build:
```bash
ng build --configuration production
```

---

## 🧪 Testing

Execute unit tests across all feature modules and services:

```bash
npm test
```

Karma will open a web browser to display real-time test results and coverage metrics.

---

## 📦 Building & Deployment

To prepare the application for production deployment:

```bash
npm run build
```

The optimized build artifacts will be stored in the `dist/` folder. You can deploy these static files to web servers such as NGINX, Apache, AWS S3 / CloudFront, Vercel, or Netlify.

---

## 🤝 Contributing

Contributions are welcome! Please adhere to the following workflow:

1. **Fork the Repository**
2. **Create a Feature Branch** (`git checkout -b feature/amazing-feature`)
3. **Commit your Changes** (`git commit -m 'feat: add amazing feature'`)
4. **Push to the Branch** (`git push origin feature/amazing-feature`)
5. **Open a Pull Request**

---

## 📄 License

This project is licensed under the MIT License — see the [LICENSE](LICENSE) file for details.
