# 🚀 End-to-End API Testing & Automation Journey (Postman + Playwright JS)

> **Goal:** Master API Testing from manual fundamentals to automated JavaScript frameworks and CI/CD pipelines—building job-ready QA automation proof of work with zero distraction.  
> **Start Date:** December 5, 2026  
> **Maintained by:** [Adarsh Jayprakash Mishra](https://github.com/Code-By-Adarsh)

---

## 📊 Overall Progress Dashboard

| Phase | Focus Area | Target Days | Status | Deliverable |
| :--- | :--- | :---: | :---: | :--- |
| **Phase 1** | Manual API Testing & HTTP Mechanics (Postman) | Days 1–3 | 🟢 Completed | Manual CRUD & Auth Scenarios |
| **Phase 2** | Postman Automation, Chaining & Newman CLI | Days 4–6 | 🟡 In Progress | Chained Scripts, Negative Suite & CI/CD |
| **Phase 3** | Playwright + JS API Automation Core | Days 7–12 | ⚪ Not Started | Automated CRUD & Auth `.spec.js` Suite |
| **Phase 4** | Framework Architecture & Hybrid UI+API | Days 13–16 | ⚪ Not Started | Reusable API Clients, Fixtures & `.env` |
| **Phase 5** | CI/CD, Mocking & Portfolio Polish | Days 17–19 | ⚪ Not Started | GitHub Actions Pipeline & HTML Reports |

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
├── .github/workflows/        # CI/CD GitHub Actions workflow
└── README.md                 # Single source of truth & daily progress tracker

🗓️ Master 19-Day Accelerated Execution Plan (Zero Distraction Roadmap)

Phase 1: Manual API Testing & HTTP Mechanics (Postman)

[x] Day 1: API Basics, REST Architecture, HTTP Methods (GET, POST, PUT, PATCH, DELETE), Headers, & First Requests on Restful-Booker (/ping, /booking).

[x] Day 2: HTTP Status Codes (2xx, 4xx, 5xx), Path vs. Query Parameters, & Auth Token Generation (POST /auth).

[x] Day 3: Full CRUD Lifecycle (POST → GET → PUT → PATCH → DELETE) using Cookie/Token Authorization.

Phase 2: Postman Scripting, Chaining & CLI Execution

[x] Day 4: Request Chaining (pm.environment.set for authToken & bookingId), Chai BDD Assertions (pm.test, pm.expect), & Collection Runner Automation (12/12 assertions passed).

[x] Day 5: Dynamic Pre-Request Test Data ($randomFirstName, randomized pricing), Negative API Testing (403, 404, 500 validation bug catch), & Newman CLI Execution (newman run — 15/15 assertions passed).

[ ] Day 6: Data-Driven Testing (CSV/JSON in Runner & Newman), JSON Schema Validation, Newman HTML Report (htmlextra), & GitHub Actions CI/CD Pipeline.

Phase 3: Playwright + JavaScript API Automation Core

[ ] Day 7: Initialize Playwright (npm init playwright@latest), project setup, playwright.config.js (baseURL, extraHTTPHeaders), & first request.get() test.

[ ] Day 8: Automating POST requests, sending JSON payloads, validating response status & headers, and parsing await response.json().

[ ] Day 9: Automating PUT, PATCH, and DELETE requests + handling authentication tokens inside test.beforeAll().

[ ] Day 10: End-to-End Chained CRUD Flow in Playwright (Create → Read → Update → Verify → Delete cleanup).

[ ] Day 11: Deep Response Assertions (expect().toMatchObject(), toHaveProperty(), array checks) & Automated Negative/Edge-Case Tests.

[ ] Day 12: Testing Pagination, Query Parameters, & Nested Endpoints on ReqRes & JSONPlaceholder.

Phase 4: Clean Framework Architecture & Hybrid Testing

[ ] Day 13: Refactoring into API Service/Client Classes (separating endpoint logic from .spec.js test files).

[ ] Day 14: Environment Management with dotenv (.env files for Dev/Staging URLs & credentials) + Test Data Factories.

[ ] Day 15: Custom Playwright Fixtures for reusable authenticated APIRequestContext instances.

[ ] Day 16: Hybrid UI + API Testing (Authenticate via API → inject storageState → verify UI state without slow UI login).

Phase 5: CI/CD, Advanced Topics & Portfolio Polish

[ ] Day 17: Network Interception & API Mocking (page.route()) to simulate 500 server errors and edge-case payloads.

[ ] Day 18: CI/CD Integration with GitHub Actions (auto-running Playwright API suite on every push + uploading HTML test reports).

[ ] Day 19: Final Code Cleanup, Architecture Diagram/Documentation in README.md, & Mock QA Interview Prep.

🔗 Practice APIs Used

Restful-Booker: https://restful-booker.herokuapp.com/apidoc/index.html (Stateful CRUD + Auth)

ReqRes: https://reqres.in/ (Users, Auth, Pagination, Delayed Responses)

JSONPlaceholder: https://jsonplaceholder.typicode.com/ (Posts, Comments, Nested Resources)
