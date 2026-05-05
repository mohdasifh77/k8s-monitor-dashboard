# ⎈ K8s Monitor Dashboard

A production-ready **Kubernetes-style cluster monitoring dashboard** built with Node.js, Docker, and GitHub Actions CI/CD.  
Simulates real K8s concepts: pods, nodes, services, liveness/readiness probes, log streaming, and scaling.

![CI/CD](https://github.com/mohdasifh77/k8s-monitor-dashboard/actions/workflows/ci-cd.yml/badge.svg)
![Docker](https://img.shields.io/badge/Docker-ready-blue?logo=docker)
![Node](https://img.shields.io/badge/Node.js-20-green?logo=node.js)

---

## 🖼️ Features

- 📊 **Live Dashboard** — Real-time cluster overview (CPU, memory, pods, nodes)
- 🔄 **Auto-refresh** every 15 seconds
- 📋 **Services view** — Status, replicas, image versions
- 🪵 **Live log stream** — INFO / WARN / ERROR logs
- ⚖️ **Scale API** — Patch replicas via REST
- 🔒 **Rate limiting** middleware
- 🐳 **Multi-stage Docker build** — Non-root user, health checks
- ⚙️ **GitHub Actions** — Test → Docker Build → Security → Lint

---

## 🧰 Tech Stack

| Tool | Purpose |
|------|---------|
| Node.js 20 | Runtime |
| Express.js | Web framework |
| Docker | Containerization |
| GitHub Actions | CI/CD pipeline |
| Jest + Supertest | Testing |

---

## 📁 Project Structure

```
k8s-monitor-dashboard/
├── src/
│   ├── app.js                  # Express app
│   ├── server.js               # Entry point + graceful shutdown
│   ├── routes/
│   │   ├── metrics.js          # /api/metrics
│   │   ├── logs.js             # /api/logs + SSE stream
│   │   └── services.js         # /api/services + scale
│   ├── middleware/
│   │   ├── logger.js           # Request logger
│   │   └── rateLimiter.js      # Rate limiter
│   └── utils/
│       └── dataGenerator.js    # Mock K8s data
├── public/
│   └── index.html              # Live dashboard UI
├── tests/
│   └── app.test.js             # API tests (10 cases)
├── .github/workflows/
│   └── ci-cd.yml               # 4-job CI/CD pipeline
├── Dockerfile                  # Multi-stage build
├── docker-compose.yml
└── package.json
```

---

## 🚀 Run Locally

### With Node.js
```bash
npm install
npm run dev
```
Open → http://localhost:4000

### With Docker
```bash
docker-compose up --build
```
Open → http://localhost:4000

---

## 📡 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | Dashboard UI |
| GET | `/healthz` | Kubernetes liveness probe |
| GET | `/readyz` | Kubernetes readiness probe |
| GET | `/api/metrics` | Cluster overview |
| GET | `/api/metrics/cpu` | CPU history |
| GET | `/api/metrics/memory` | Memory history |
| GET | `/api/services` | All services |
| GET | `/api/services/:id` | Single service |
| PATCH | `/api/services/:id/scale` | Scale replicas |
| GET | `/api/logs` | Recent logs |
| GET | `/api/logs/stream` | Live log stream (SSE) |

---

## ⚙️ CI/CD Pipeline

```
Push to main
    │
    ├── 🧪 Test           → Jest + coverage
    ├── 🐳 Docker Build   → Multi-stage image
    ├── 🔒 Security       → npm audit
    └── 📋 Lint           → Code quality scan
```

---

## 👤 Author

**mohdasifh77** — [github.com/mohdasifh77](https://github.com/mohdasifh77)
