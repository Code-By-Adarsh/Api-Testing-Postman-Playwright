🚀 End-to-End API Testing & Automation Journey (Postman + Playwright JS)

> **Goal:** Master API Testing from manual fundamentals to automated JavaScript frameworks and CI/CD pipelines—building job-ready QA automation proof of work with zero distraction.
> **Start Date:** December 5, 2026  
> **Maintained by:** [Adarsh Jayprakash Mishra](https://github.com/Code-By-Adarsh)

---

## 📊 Overall Progress Dashboard

| Phase | Focus Area | Target Days | Status | Deliverable |
| :--- | :--- | :---: | :---: | :--- |
| **Phase 1** | Manual API Testing & Test Design (Postman) | Days 1–4 | 🟡 In Progress | Test Scenarios & Bug Logs |
| **Phase 2** | Postman Scripting, Chaining & Newman CLI | Days 5–8 | ⚪ Not Started | Exported Collection & Env JSONs |
| **Phase 3** | Playwright + JS API Automation Core | Days 9–14 | ⚪ Not Started | Automated CRUD & Auth `.spec.js` Suite |
| **Phase 4** | Framework Architecture & Hybrid UI+API | Days 15–18 | ⚪ Not Started | Reusable API Clients, Fixtures & `.env` |
| **Phase 5** | CI/CD, Reporting & Interview Readiness | Days 19–21 | ⚪ Not Started | GitHub Actions Pipeline & HTML Reports |

---

## ⚙️ Daily Non-Negotiable Routine (60 Mins / Day)
1. **15 Mins — Concept & Notion Notes:** Read one topic, summarize key rules, status codes, and code snippets in Notion.
2. **35 Mins — Hands-On Execution:** Build and test against live APIs (**Restful-Booker**, **ReqRes**, **JSONPlaceholder**) in Postman or VS Code.
3. **10 Mins — Proof of Work:**
   - ✅ Push exported JSON or `.spec.js` code to this GitHub repo.
   - ✅ Check off the completed day in this `README.md`.
   - ✅ Publish a short daily learning update on **LinkedIn**.

---

## 📂 Repository Structure

```text
├── postman/                  # Exported Postman Collections & Environment JSONs
├── playwright/               # Playwright + JavaScript API Automation Framework
│   ├── tests/                # API & Hybrid test specs (*.spec.js)
│   ├── utils/                # Reusable API client helpers & payload builders
│   └── playwright.config.js  # BaseURL, headers, & reporter configuration
├── .github/workflows/        # CI/CD GitHub Actions workflow (Phase 5)
└── README.md                 # Single source of truth & daily progress tracker
🗓️ Master 21-Day Execution Plan (Zero Distraction Roadmap)
Phase 1: Manual API Testing & HTTP Mechanics (Postman)
[ ] Day 1: API Basics, REST Architecture, HTTP Methods (GET, POST, PUT, PATCH, DELETE), Headers, & First Requests on Restful-Booker (/ping, /booking).

[ ] Day 2: HTTP Status Codes (2xx, 4xx, 5xx), Path vs. Query Parameters, & Auth Token Generation (POST /auth).

[ ] Day 3: Full CRUD Lifecycle (POST → GET → PUT → PATCH → DELETE) using Cookie/Token Authorization.

[ ] Day 4: API Test Case Design — Positive, Negative, Boundary Value, Invalid Payload, & Unauthorized (401/403) Testing + Export Collection v1 to /postman.

Phase 2: Postman Scripting, Chaining & CLI Execution
[ ] Day 5: Postman Variables Hierarchy (Global, Collection, Environment) & Dynamic Variables ({{$randomFirstName}}, timestamps).

[ ] Day 6: Pre-request & Post-response Scripts in JavaScript — Writing pm.test() assertions for status codes, response time, and JSON body values.

[ ] Day 7: Request Chaining (Extracting token & bookingid automatically across requests) + JSON Schema Validation.

[ ] Day 8: Data-Driven Testing with Collection Runner (CSV/JSON) + Running Collections via CLI using Newman + Export Final Collection & Env JSONs to /postman.

Phase 3: Playwright + JavaScript API Automation Core
[ ] Day 9: Initialize Playwright (npm init playwright@latest), project setup, playwright.config.js (baseURL, extraHTTPHeaders), & first request.get() test.

[ ] Day 10: Automating POST requests, sending JSON payloads, validating response status & headers, and parsing await response.json().

[ ] Day 11: Automating PUT, PATCH, and DELETE requests + handling authentication tokens inside test.beforeAll().

[ ] Day 12: End-to-End Chained CRUD Flow in Playwright (Create → Read → Update → Verify → Delete cleanup).

[ ] Day 13: Deep Response Assertions (expect().toMatchObject(), toHaveProperty(), array checks) & Automated Negative/Edge-Case Tests.

[ ] Day 14: Testing Pagination, Query Parameters, & Nested Endpoints on ReqRes & JSONPlaceholder.

Phase 4: Clean Framework Architecture & Hybrid Testing
[ ] Day 15: Refactoring into API Service/Client Classes (separating endpoint logic from .spec.js test files).

[ ] Day 16: Environment Management with dotenv (.env files for Dev/Staging URLs & credentials) + Test Data Factories.

[ ] Day 17: Custom Playwright Fixtures for reusable authenticated APIRequestContext instances.

[ ] Day 18: Hybrid UI + API Testing (Authenticate via API → inject storageState → verify UI state without slow UI login).

Phase 5: CI/CD, Advanced Topics & Portfolio Polish
[ ] Day 19: Network Interception & API Mocking (page.route()) to simulate 500 server errors and edge-case payloads.

[ ] Day 20: CI/CD Integration with GitHub Actions (auto-running Playwright API suite on every push + uploading HTML test reports).

[ ] Day 21: Final Code Cleanup, Architecture Diagram/Documentation in README.md, & Mock QA Interview Prep.

🔗 Practice APIs Used
Restful-Booker: https://restful-booker.herokuapp.com/apidoc/index.html (Stateful CRUD + Auth)

ReqRes: https://reqres.in/ (Users, Auth, Pagination, Delayed Responses)

JSONPlaceholder: https://jsonplaceholder.typicode.com/ (Posts, Comments, Nested Resources)


---

### How We Work Together Every Day From Here
Whenever you sit down for your daily session, just message **"Start Day X"** (starting with **"Start Day 1"**). Every single day, I will give you:
1. **15-Min Concept + Exact Notion Note Template** (ready to paste into Notion).
2. **35-Min Hands-On Task** (step-by-step Postman or VS Code Playwright task).
3. **GitHub Commit Message + Ready-to-Post LinkedIn Update** based on what you built that day.

Paste this `README.md` into your repo, push it, and let me know when you're ready for **Day 1**!