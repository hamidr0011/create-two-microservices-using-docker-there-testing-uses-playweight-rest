<div align="center">
  <img src="https://raw.githubusercontent.com/simple-icons/simple-icons/develop/icons/docker.svg" width="100" height="100" />
  <h1>Microservices Ecosystem</h1>
  <p>A scalable, containerized architecture featuring an API Gateway, User Service, Order Service, and a React Frontend.</p>
</div>

<hr />

## Overview

This project demonstrates a modern microservices architecture built with **Node.js**, **Express**, and **React**, orchestrated using **Docker Compose**. It implements a centralized **API Gateway** pattern to handle routing, cross-cutting concerns, and service discovery within a private network.

### Key Features

- <img src="https://raw.githubusercontent.com/simple-icons/simple-icons/develop/icons/express.svg" width="16" height="16" /> **API Gateway**: Central entry point using `express-http-proxy`.
- <img src="https://raw.githubusercontent.com/simple-icons/simple-icons/develop/icons/nodedotjs.svg" width="16" height="16" /> **Decoupled Services**: Independent User and Order services.
- <img src="https://raw.githubusercontent.com/simple-icons/simple-icons/develop/icons/react.svg" width="16" height="16" /> **Modern Frontend**: Vite-powered React application.
- <img src="https://raw.githubusercontent.com/simple-icons/simple-icons/develop/icons/playwright.svg" width="16" height="16" /> **End-to-End Testing**: Robust testing suite using Playwright.
- <img src="https://raw.githubusercontent.com/simple-icons/simple-icons/develop/icons/docker.svg" width="16" height="16" /> **Containerization**: Fully dockerized environment for seamless deployment.

<hr />

## System Architecture

```mermaid
graph TD
    User([User Context]) --> Frontend[Frontend - Port 5173]
    Frontend --> Gateway[API Gateway - Port 3000]
    
    subgraph "Internal Network"
        Gateway --> UserService[User Service - Port 3001]
        Gateway --> OrderService[Order Service - Port 3002]
    end
    
    subgraph "Testing Layer"
        Playwright[Playwright Tests] --> Gateway
    end
```

<hr />

## Service Breakdown

| Service | Technology | Port | Responsibility |
| :--- | :--- | :--- | :--- |
| **Gateway** | Node.js / Express | `3000` | Request routing, CORS, and proxying. |
| **User Service** | Node.js / Express | `3001` | Management of user profiles and data. |
| **Order Service** | Node.js / Express | `3002` | Handling of order lifecycle and transactions. |
| **Frontend** | React / Vite | `5173` | User interface and service interaction. |

<hr />

## Technology Stack

<div align="center">
  <img src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" />
  <img src="https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white" />
  <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" />
  <img src="https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white" />
  <img src="https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white" />
  <img src="https://img.shields.io/badge/Playwright-2EAD33?style=for-the-badge&logo=playwright&logoColor=white" />
</div>

<hr />

## Getting Started

### Prerequisites

- <img src="https://raw.githubusercontent.com/simple-icons/simple-icons/develop/icons/docker.svg" width="14" height="14" /> **Docker Desktop** installed.
- <img src="https://raw.githubusercontent.com/simple-icons/simple-icons/develop/icons/nodedotjs.svg" width="14" height="14" /> **Node.js** (for local test execution).

### Deployment

1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   cd ds608-project
   ```

2. **Spin up the containers**:
   ```bash
   docker-compose up --build
   ```

3. **Access the application**:
   - Frontend: `http://localhost:5173`
   - API Gateway: `http://localhost:3000`

<hr />

## Testing

The project uses **Playwright** for end-to-end and REST API testing.

1. **Navigate to the tests directory**:
   ```bash
   cd tests
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Run tests**:
   ```bash
   npx playwright test
   ```

<hr />

## Project Structure

```text
ds608-project/
├── frontend/          # React + Vite application
├── gateway/           # Express API Gateway
├── user-service/      # User management microservice
├── order-service/     # Order management microservice
├── tests/             # Playwright E2E test suite
├── docker-compose.yml # Orchestration config
└── playwright.config.js
```

---

<div align="center">
  <p>Built with precision and scalability in mind.</p>
</div>
