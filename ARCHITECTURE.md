# MyHealthPal — Architecture & Design Reference

> Prepared for interview preparation — May 2026  
> Full-stack AI-powered health companion application

---

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [High-Level Architecture](#2-high-level-architecture)
3. [Tech Stack](#3-tech-stack)
4. [Repository Structure](#4-repository-structure)
5. [Backend — Spring Boot](#5-backend--spring-boot)
   - 5.1 [Package Structure](#51-package-structure)
   - 5.2 [Data Models & Schema](#52-data-models--schema)
   - 5.3 [Repository Layer](#53-repository-layer)
   - 5.4 [Service Layer](#54-service-layer)
   - 5.5 [Controller Layer & REST API](#55-controller-layer--rest-api)
   - 5.6 [Configuration](#56-configuration)
   - 5.7 [External Integrations](#57-external-integrations)
6. [AI/ML Service — Flask](#6-aiml-service--flask)
7. [Frontend — Next.js](#7-frontend--nextjs)
   - 7.1 [Pages & Routes](#71-pages--routes)
   - 7.2 [Components](#72-components)
   - 7.3 [Next.js API Routes (BFF)](#73-nextjs-api-routes-bff)
   - 7.4 [State & Data Fetching](#74-state--data-fetching)
8. [Data Flow Walkthroughs](#8-data-flow-walkthroughs)
   - 8.1 [New User Onboarding](#81-new-user-onboarding)
   - 8.2 [Doctor Chat Session](#82-doctor-chat-session)
   - 8.3 [Therapy Session with Sentiment Analysis](#83-therapy-session-with-sentiment-analysis)
   - 8.4 [Local Healthcare Search](#84-local-healthcare-search)
9. [Database Design](#9-database-design)
10. [Security Model](#10-security-model)
11. [Environment Variables & Configuration](#11-environment-variables--configuration)
12. [Known Design Decisions & Trade-offs](#12-known-design-decisions--trade-offs)
13. [Testing Strategy](#13-testing-strategy)

---

## 1. Project Overview

**MyHealthPal** is a full-stack web application that serves as an AI-powered personal health companion. It targets users who want accessible medical guidance, mental health support, and information about nearby healthcare facilities — all from a single, conversational interface.

### Core Features

| Feature | Description |
|---|---|
| **AI Doctor Chat** | Conversational interface powered by GPT-3.5-turbo. Each session is pre-seeded with the user's demographic and medical history so the model acts as a personalised virtual medical assistant. |
| **AI Therapy Chat** | A separate GPT session configured with a therapist persona. User messages are analysed for sentiment before being forwarded to GPT, so tone-aware responses are possible. |
| **Vision-Assisted Medicine Lookup** | Users can open a camera feed; once a hand is detected (via TensorFlow HandPose), a frame is captured and sent to Google Vision OCR to extract medicine/drug names, which are then sent as a question to the doctor bot. |
| **Speech-to-Text Therapy** | The therapy UI uses the browser's Web Speech API for input and the Text-to-Speech API (Google Cloud) for bot responses, creating a voice-first therapy experience. |
| **Local Healthcare Finder** | Uses the browser's Geolocation API and a backend Haversine-distance filter to surface nearby healthcare facilities from the database. |
| **User Assessment / Waiting Room** | On first visit, users complete a demographic form and a lifestyle/medical history questionnaire before being admitted to any chat session. |

---

## 2. High-Level Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                         Browser                              │
│                                                              │
│   Next.js 15 (App Router) — port 3000                       │
│   ┌──────────────────────────────────────────────────────┐  │
│   │  Pages & React Components (TypeScript + Tailwind)    │  │
│   │  /api/vision  → Google Vision API      (Server BFF)  │  │
│   │  /api/textToSpeech → Google Cloud TTS  (Server BFF)  │  │
│   └──────────────────────────────────────────────────────┘  │
│         │ axios / fetch (NEXT_PUBLIC_API_BASE_URL)           │
└─────────│───────────────────────────────────────────────────┘
          │
          ▼
┌─────────────────────────────┐
│  Spring Boot 3.4 — port 8080│
│  (Java 21, Gradle)          │
│                             │
│  REST API  (/api/**)        │
│  JPA ──► H2 (dev)           │
│           └► PostgreSQL     │
│             (Supabase, prod)│
│                             │
│  WebClient ──►  Flask :6000 │
└──────────────┬──────────────┘
               │ POST /predict
               ▼
┌──────────────────────────────┐
│  Flask + TensorFlow — port   │
│  6000                        │
│  POST /predict  (sentiment)  │
│  POST /speech-to-text (pydub │
│         + Google SR)         │
└──────────────────────────────┘

External SaaS
  • OpenAI GPT-3.5-turbo  (via Spring RestTemplate)
  • Google Vision API      (via Next.js BFF)
  • Google Cloud TTS       (via Next.js BFF)
```

The three services are **independently deployable** and communicate over HTTP. In development all three run locally.

---

## 3. Tech Stack

### Backend
| Layer | Choice | Notes |
|---|---|---|
| Language | Java 21 | LTS, virtual threads available |
| Framework | Spring Boot 3.4.0 | Web, Data JPA, WebFlux (WebClient only), Mail |
| Build | Gradle (Kotlin DSL) | `build.gradle` |
| ORM | Spring Data JPA / Hibernate | Entities define schema (`ddl-auto=create-drop` in dev) |
| Database (dev) | H2 in-memory | `jdbc:h2:mem:myhealthpal`; H2 console at `/h2-console` |
| Database (prod) | PostgreSQL via Supabase | Configured via env vars; `.env` support via `spring.config.import` |
| HTTP client | `RestTemplate` (OpenAI) + `WebClient` (Flask) | `WebClient` bean from `WebClientConfig`; blocking `.block()` in service |
| Code gen | Lombok | `@Data`, `@Getter`, `@Setter`, `@NoArgsConstructor`, etc. |

### AI/ML Service
| Layer | Choice |
|---|---|
| Language | Python 3 |
| Framework | Flask + flask-cors |
| ML | TensorFlow/Keras, scikit-learn, joblib |
| Audio | pydub + SpeechRecognition |

### Frontend
| Layer | Choice | Notes |
|---|---|---|
| Framework | Next.js 15.0.3 (App Router) | React 19 RC |
| Language | TypeScript | Strict mode |
| Styling | Tailwind CSS + daisyUI | Custom brand colours `myblue`, `mylightblue` |
| HTTP | axios | Reads `NEXT_PUBLIC_API_BASE_URL` |
| ML (browser) | `@tensorflow/tfjs` + `@tensorflow-models/handpose` + MediaPipe | HandPose for gesture detection |
| Fonts | Geist (local WOFF) | Vercel Geist family |

---

## 4. Repository Structure

```
MyHealthPal/
├── MyHealthPal--Backend-main/
│   └── my-health-pal/
│       ├── build.gradle
│       ├── settings.gradle
│       ├── .env.example
│       ├── application.properties        ← runtime config + env import
│       └── src/
│           ├── main/java/com/my_health_pal/
│           │   ├── MyHealthPalApplication.java
│           │   ├── config/
│           │   │   ├── WebConfig.java        ← CORS
│           │   │   └── WebClientConfig.java  ← WebClient bean
│           │   ├── controller/               ← REST controllers
│           │   ├── service/                  ← business logic
│           │   ├── repository/               ← JPA repos
│           │   ├── model/                    ← JPA entities
│           │   ├── dto/                      ← data transfer objects
│           │   └── enums/
│           │       └── SessionType.java
│           └── test/java/com/my_health_pal/
│               └── MyHealthPalApplicationTests.java
│
├── MyHealthPal_AI-main/
│   ├── app.py                  ← Flask API (serve)
│   ├── sentiment_analysis.py   ← offline training pipeline
│   ├── sentiment_model.h5      ← trained Keras model
│   ├── tokenizer.joblib
│   ├── label_encoder.joblib
│   └── requirements.txt
│
└── myhealthpal--frontend-main/
    ├── next.config.ts          ← rewrites + image domains
    ├── tailwind.config.ts
    ├── package.json
    └── src/
        ├── app/
        │   ├── layout.tsx
        │   ├── page.tsx                     ← Home
        │   ├── assessment-user/page.tsx
        │   ├── assessment-medical/page.tsx
        │   ├── doctor/page.tsx
        │   ├── therapist/page.tsx
        │   ├── local-healthcare/page.tsx
        │   ├── about-us/page.tsx
        │   ├── video/page.tsx               ← standalone demo
        │   ├── text-speech/page.tsx         ← TTS demo
        │   └── api/
        │       ├── vision/route.ts          ← BFF → Google Vision
        │       └── textToSpeech/route.ts    ← BFF → Google TTS
        ├── components/
        │   ├── navbar/, footer/, landing/
        │   ├── assessment-user/userForm.tsx
        │   ├── doctor/doctor.tsx
        │   ├── local-healthcare/
        │   │   ├── local-services.tsx
        │   │   └── hotlines.tsx
        │   └── CameraFeed.tsx
        └── assets/
            ├── face/spigniv.png
            ├── therapist/
            └── healthcare_images/hospital_1.jpg … hospital_10.jpg
```

---

## 5. Backend — Spring Boot

### 5.1 Package Structure

```
com.my_health_pal
├── config          WebConfig (CORS), WebClientConfig (reactive HTTP client)
├── controller      One controller per domain entity
├── service         Business logic, GPT/Flask orchestration
├── repository      Spring Data JPA interfaces
├── model           JPA entities (map directly to DB tables)
├── dto             Lightweight objects for API I/O
└── enums           SessionType
```

---

### 5.2 Data Models & Schema

The schema is **ORM-managed** — Hibernate derives DDL from entity annotations. In development the schema is recreated on every start (`create-drop`).

#### `User`
```
users
├── id              BIGINT PK (auto)
├── firstName       VARCHAR
├── lastName        VARCHAR
├── age             INT
├── email           VARCHAR
├── gender          VARCHAR
├── latitude        DOUBLE
├── longitude       DOUBLE
├── medicalHistory  TEXT
└── hasFilledWaitingRoom  BOOLEAN
```

#### `Session`
```
sessions
├── id              BIGINT PK (auto)
├── user_id         FK → users.id   (many-to-one)
├── sessionType     VARCHAR  (DOCTOR | MENTAL_HEALTH_THERAPIST)
├── startTime       TIMESTAMP  (@PrePersist — set on create)
├── endTime         TIMESTAMP
└── completed       BOOLEAN
```

#### `Message`
```
messages
├── id              BIGINT PK (auto)
├── session_id      FK → sessions.id  (many-to-one)
├── sender          VARCHAR  ("user" | "ChatGPT" | "system")
├── content         VARCHAR(5000)
└── timestamp       TIMESTAMP  (@PrePersist)
```

#### `Diagnosis`
```
diagnoses
├── id              BIGINT PK (auto)
├── session_id      FK → sessions.id  (unique — one-to-one)
├── diagnosisText   TEXT
└── createdAt       TIMESTAMP
```

#### `HealthcarePlace`
```
healthcare_places
├── id              BIGINT PK (auto)
├── name            VARCHAR
├── address         VARCHAR
├── latitude        DOUBLE
├── longitude       DOUBLE
└── imageUrl        VARCHAR
```

**Entity relationships:**
```
User ──(1:N)── Session ──(1:N)── Message
                    └──(1:1)── Diagnosis
HealthcarePlace  (standalone)
```

---

### 5.3 Repository Layer

All repositories extend `JpaRepository<Entity, Long>`. Custom query methods:

| Repository | Custom methods |
|---|---|
| `SessionRepository` | `List<Session> findSessionByUser_Id(Long userId)` |
| `MessageRepository` | `List<Message> findMessagesBySession_Id(Long sessionId)` |
| Others | Standard CRUD only |

No native SQL queries, no Specifications, no projections — deliberately simple data access layer.

---

### 5.4 Service Layer

#### `UserService`
- `getUserById(Long id)` — load or throw
- `createUser(User user)` — save new user
- `updateMedicalHistory(Long id, String raw)` — normalises escaped newlines (`\\n` → `\n`) and quotes before saving

#### `SessionService`
Responsible for session lifecycle and **context seeding**:

- `createSession(Long userId)` — creates a `DOCTOR` session, then injects two `Message` rows:
  1. A **system message** containing a long prompt that establishes the GPT persona as a virtual medical assistant (`sender = "system"`)
  2. A **user seed message** containing the patient's gender, age, and full medical history — giving GPT immediate context without requiring the user to re-explain their situation
- `createTherapySession(Long userId)` — creates a `MENTAL_HEALTH_THERAPIST` session, injects one system message establishing the therapist persona
- Standard `getSession`, `getAllSessions`, `updateSession`, `deleteSession`, `getSessionsByUserId`

#### `MessageService`
Orchestrates the chat and therapy message flows:

- `getMessagesBySessionId(Long id)` — fetch ordered chat history
- **Doctor flow** (`processAndReplyMessage`):
  1. Save the incoming user message
  2. Fetch all session messages → build `List<MessageHistoryDto>`
  3. Delegate to `GPTService.generateReply()` → get GPT text
  4. If the user message contains a medicine-prefix marker (from the Vision flow), **delete** the raw user message before saving to keep history clean
  5. Save and return a `MessageResponseDto` containing both user and GPT messages
- **Therapy flow** (`processTherapyMessage`):
  1. Call `SentimentService.analyseSentiment(text)` **blocking** (`.block()`)
  2. Append the sentiment label to the user message: e.g. `"I feel sad today. [Sentiment: negative]"`
  3. Save augmented user message
  4. Delegate to `GPTService.generateReply()` with full history
  5. Save and return GPT reply

#### `GPTService`
- Calls **OpenAI Chat Completions** (`gpt-3.5-turbo`) via `RestTemplate`
- Builds a messages array from `List<MessageHistoryDto>` (preserving the full conversation window)
- Appends a final instruction: *"These are the previous messages in our conversation. The most recent one is: [content]. Please reply."*
- Saves the returned text as a new `Message` with `sender = "ChatGPT"`

#### `SentimentService`
- Reactive `WebClient` POST to Flask `/predict` with `SentimentRequest { text }`
- Maps response body to `SentimentResponse.sentiment` (string label)
- Returns `Mono<String>`; callers use `.block()` — effectively synchronous

#### `DiagnosisService`
- Standard CRUD
- Contains `generateAndSaveDiagnosis(Session session, String symptoms)` — constructs a GPT prompt asking for a diagnosis and saves the result — **however, this method is not called by any controller** in the current codebase (dead code path)

#### `HealthcarePlaceService`
- `findNearby(double lat, double lon, double maxDistanceKm)` — loads **all** rows from the database then filters using Haversine distance computed in-memory (not a database-level geo query)

---

### 5.5 Controller Layer & REST API

All controllers are annotated `@RestController` and use `@CrossOrigin` in addition to the global CORS config.

#### Users — `UserController`
| Method | Path | Body / Params | Response |
|---|---|---|---|
| `GET` | `/api/users/{id}` | — | `User` |
| `POST` | `/api/users` | `User` JSON | `User` |
| `PATCH` | `/api/users/{id}/medical-history` | Raw `String` body | `User` |

#### Sessions — `SessionController`
| Method | Path | Body / Params | Response |
|---|---|---|---|
| `GET` | `/api/sessions` | — | `List<Session>` |
| `GET` | `/api/sessions/{id}` | — | `Session` |
| `POST` | `/api/sessions` | `?userId=` | `Session` (doctor) |
| `POST` | `/api/sessions/therapy` | `?userId=` | `Session` (therapy) |
| `PUT` | `/api/sessions/{id}` | `Session` JSON | `Session` |
| `GET` | `/api/sessions/user/{userId}` | — | `List<Session>` |
| `DELETE` | `/api/sessions/{id}` | — | `void` |

#### Messages — `MessageController`
| Method | Path | Body / Params | Response |
|---|---|---|---|
| `GET` | `/api/messages` | — | `List<Message>` |
| `GET` | `/api/messages/{id}` | — | `Message` |
| `GET` | `/api/messages/session/{id}` | — | `List<Message>` |
| `POST` | `/api/messages/{sessionId}` | `Message` JSON | `MessageResponseDto` |
| `POST` | `/api/messages/therapy/{sessionId}` | Plain text body | `MessageResponseDto` |

#### Diagnoses — `DiagnosisController`
| Method | Path | Body / Params | Response |
|---|---|---|---|
| `GET` | `/api/diagnoses` | — | `List<Diagnosis>` |
| `GET` | `/api/diagnoses/{id}` | — | `Diagnosis` |
| `POST` | `/api/diagnoses` | `Diagnosis` JSON | `Diagnosis` |

#### Healthcare Places — `HealthcarePlaceController`
| Method | Path | Body / Params | Response |
|---|---|---|---|
| `GET` | `/api/healthcare-places` | — | `List<HealthcarePlace>` |
| `GET` | `/api/healthcare-places/nearby` | `?lat=&lon=&maxDistance=` | `List<HealthcarePlace>` |
| `GET` | `/api/healthcare-places/{id}` | — | `HealthcarePlace` |
| `POST` | `/api/healthcare-places` | `HealthcarePlace` JSON | `HealthcarePlace` |
| `DELETE` | `/api/healthcare-places/{id}` | — | `void` |

#### Sentiment — `SentimentController`
| Method | Path | Body | Response |
|---|---|---|---|
| `POST` | `/api/sentiment` | `SentimentRequest { text }` | `SentimentResponse { sentiment }` |

#### GPT — `GPTController`
| Method | Path | Body | Response |
|---|---|---|---|
| `POST` | `/api/gpt/chat` | Raw string prompt | String reply |
| `POST` | `/api/gpt/chat/{sessionId}` | Raw string | String reply (session context) |

---

### 5.6 Configuration

#### `WebConfig.java` (CORS)
- Allowed origins: comma-separated value of `cors.allowed.origins` (default `http://localhost:3000`)
- Allowed methods: `GET, POST, PUT, DELETE, OPTIONS, PATCH`
- Allowed headers: `*`
- Credentials: `true`
- Applied to all paths `/**`

#### `WebClientConfig.java`
- Registers a `WebClient` bean
- Base URL set to `flask.api.url` — **must be the full URL including the `/predict` path** since no path is appended at call sites

#### `application.properties` (key settings)
```properties
# Dev database (in-memory; wipes on restart)
spring.datasource.url=jdbc:h2:mem:myhealthpal
spring.datasource.driver-class-name=org.h2.Driver
spring.jpa.database-platform=org.hibernate.dialect.H2Dialect
spring.jpa.hibernate.ddl-auto=create-drop
spring.h2.console.enabled=true

# Production (comment above, uncomment below)
# spring.datasource.url=${SPRING_DATASOURCE_URL}
# spring.datasource.username=${SPRING_DATASOURCE_USERNAME}
# spring.datasource.password=${SPRING_DATASOURCE_PASSWORD}
# spring.jpa.database-platform=org.hibernate.dialect.PostgreSQLDialect
# spring.jpa.hibernate.ddl-auto=update

flask.api.url=${FLASK_API_URL:http://localhost:6000/predict}
cors.allowed.origins=${CORS_ALLOWED_ORIGINS:http://localhost:3000}
openai.api.key=${OPEN_AI_KEY}
openai.api.url=https://api.openai.com/v1/chat/completions
server.port=${PORT:8080}
spring.config.import=optional:file:.env[.properties]
```

---

### 5.7 External Integrations

#### OpenAI GPT-3.5-turbo
- Called from `GPTService` via **`RestTemplate`** (synchronous)
- Auth: `Authorization: Bearer <openai.api.key>` header
- Request: `{ model, messages[] }` — messages includes full session history
- Endpoint: `openai.api.url` (Chat Completions v1)

#### Flask Sentiment Service
- Called from `SentimentService` via **`WebClient`** (reactive)
- No auth — Flask runs with `CORS(app, origins="*")`
- Request: `{ "text": "..." }` to `flask.api.url`
- Response: `{ "sentiment": "positive" | "negative" | "neutral" }`

---

## 6. AI/ML Service — Flask

**Location:** `MyHealthPal_AI-main/`  
**Runtime port:** `6000`

### Endpoints

| Method | Path | Input | Output |
|---|---|---|---|
| `POST` | `/predict` | `{ "text": "..." }` | `{ "sentiment": "..." }` |
| `POST` | `/speech-to-text` | Multipart `audio_file` | `{ "text": "..." }` |

### Sentiment Model (`app.py`)
1. Load `tokenizer.joblib`, `label_encoder.joblib`, `sentiment_model.h5` at startup
2. On `/predict`:
   - Tokenize and pad input text to max length 100
   - Run Keras `model.predict()`
   - If `max(probabilities) < 0.65` → return `"neutral"` (confidence threshold)
   - Otherwise decode via `label_encoder`

### Training Pipeline (`sentiment_analysis.py`)
- Reads `sentiment140.csv` (Sentiment140 dataset — 1.6M tweets, not bundled)
- Balances classes, trains an `Embedding → GlobalAveragePooling1D → Dense(64, relu) → Dense(softmax)` architecture
- Saves `sentiment_model.h5`, `tokenizer.joblib`, `label_encoder.joblib`

### Speech-to-Text (`app.py`)
- Accepts multipart audio file
- Converts via `pydub` to WAV
- Passes to `speech_recognition.Recognizer().recognize_google()` (free Google SR)
- Returns transcribed text

---

## 7. Frontend — Next.js

**Location:** `myhealthpal--frontend-main/`  
**Runtime port:** `3000` (dev) / configurable (prod)

### 7.1 Pages & Routes

| Route | File | Purpose |
|---|---|---|
| `/` | `app/page.tsx` | Landing page: Navbar, Landing hero, Footer |
| `/assessment-user` | `assessment-user/page.tsx` | Step 1: Collect name, age, gender, email, location → `POST /api/users` |
| `/assessment-medical` | `assessment-medical/page.tsx` | Step 2: Lifestyle questionnaire → `PATCH /api/users/{id}/medical-history` + `POST /api/sessions` → redirect to `/doctor` |
| `/doctor` | `doctor/page.tsx` | Doctor chat UI; reads `sessionId` from URL/storage; hosts `DoctorChat` |
| `/therapist` | `therapist/page.tsx` | Voice-first therapy UI; Web Speech API input + TTS output |
| `/local-healthcare` | `local-healthcare/page.tsx` | Geolocation + nearby facility map + emergency hotlines |
| `/about-us` | `about-us/page.tsx` | Static team info |
| `/video` | `video/page.tsx` | Standalone demo: camera + HandPose + Vision OCR (prototype) |
| `/text-speech` | `text-speech/page.tsx` | Minimal TTS demo form |

### 7.2 Components

#### `navbar/navbar.tsx`
- Brand name + home link
- Navigation link to `/local-healthcare`
- Background audio player (currently commented out)

#### `landing/landing.tsx`
- Marketing copy and call-to-action buttons
- Links to `/assessment-user` (Start Checkup) and `/therapist` (Therapy)

#### `assessment-user/userForm.tsx`
- Controlled form: first/last name, age, gender, email
- On submit: `POST {API_BASE}/api/users` → stores `userId` in `localStorage` or URL param → navigates to `/assessment-medical`

#### `doctor/doctor.tsx`
- Fetches existing messages: `GET {API_BASE}/api/messages/session/{sessionId}`
- Renders chat history; textarea + send button
- **Vision integration:** "Open Camera" button → modal with `CameraFeed`
  - When a hand is detected for ~2 s → captures frame → `POST /api/vision` (Next.js BFF) → Google Vision OCR
  - Extracted medicine/drug name is prepended with a special marker and sent as the user message to the backend

#### `CameraFeed.tsx`
- Streams webcam via `getUserMedia`
- Loads `@tensorflow-models/handpose` model on mount
- Polls with `requestAnimationFrame`; when a hand landmark is detected for a sustained period, calls `captureFrame()` → passes base64 image to parent via `onCapture` callback

#### `local-healthcare/local-services.tsx`
- Requests geolocation from browser
- `GET {API_BASE}/api/healthcare-places/nearby?lat=&lon=&maxDistance=10`
- Renders result as a **carousel** (daisyUI)
- Images are mapped from static local assets (`hospital_1.jpg` … `hospital_10.jpg`) by index — **not** from `place.imageUrl`

#### `local-healthcare/hotlines.tsx`
- Static display: 911, SAMHSA helpline (1-800-273-8255), Poison Control, Crisis Text Line

#### `therapist/page.tsx`
- Web Speech API (`SpeechRecognition`) for voice input
- Sends transcript to `POST {API_BASE}/api/messages/therapy/{sessionId}`
- Receives GPT reply → `POST /api/textToSpeech` (Next.js BFF) → plays back audio

---

### 7.3 Next.js API Routes (BFF)

These routes run **server-side inside Next.js** and proxy to Google APIs, keeping the `GOOGLE_API_KEY` out of the browser bundle.

#### `api/vision/route.ts`
- Receives base64 image from the frontend
- `POST https://vision.googleapis.com/v1/images:annotate?key=${GOOGLE_API_KEY}`
- Returns `TEXT_DETECTION` annotation results

#### `api/textToSpeech/route.ts`
- Receives text string
- `POST https://texttospeech.googleapis.com/v1/text:synthesize?key=${GOOGLE_API_KEY}`
- Returns base64-encoded audio content

### 7.4 State & Data Fetching

- **No global state manager** (no Redux / Zustand)
- `localStorage` used for `userId` and `sessionId` between page navigations
- HTTP calls made with **axios** directly from component code (no custom hooks or React Query)
- `NEXT_PUBLIC_API_BASE_URL` environment variable controls the Spring Boot base URL from the browser

---

## 8. Data Flow Walkthroughs

### 8.1 New User Onboarding

```
Browser                          Next.js         Spring Boot
  │                                 │                  │
  │  Fill assessment-user form      │                  │
  │─────────────────────────────────────────────────►  │
  │  POST /api/users                                   │
  │  { firstName, lastName, age, email, gender }       │
  │◄────────────────────────────────────────────────── │
  │  { id, ... }  ← store userId in localStorage      │
  │                                                    │
  │  Fill medical questionnaire (assessment-medical)   │
  │─────────────────────────────────────────────────►  │
  │  PATCH /api/users/{userId}/medical-history         │
  │  body: "Lifestyle answers as structured text"      │
  │◄────────────────────────────────────────────────── │
  │  Updated User                                      │
  │                                                    │
  │─────────────────────────────────────────────────►  │
  │  POST /api/sessions?userId={userId}                │
  │◄────────────────────────────────────────────────── │
  │  Session { id, ... }  ← store sessionId           │
  │                                                    │
  │  Navigate to /doctor?sessionId=...                 │
```

On `POST /api/sessions`, the backend seeds two messages automatically so GPT already knows the patient context when the first real message arrives.

---

### 8.2 Doctor Chat Session

```
Browser                 Spring Boot             OpenAI
  │                          │                    │
  │  POST /api/messages/{sessionId}               │
  │  { sender: "user", content: "I have a fever" }│
  │                          │                    │
  │                     save user msg             │
  │                          │                    │
  │                     fetch all session msgs    │
  │                          │                    │
  │                          │── POST /v1/chat/completions ──►
  │                          │   messages: [system, userSeed,  │
  │                          │              ...history,        │
  │                          │              "I have a fever"]  │
  │                          │◄──────────────────────────────  │
  │                          │   choices[0].message.content    │
  │                          │                    │
  │                     save GPT reply as sender="ChatGPT"
  │◄─────────────────────────│                    │
  │  MessageResponseDto      │                    │
  │  { userMessage, gptMessage }                  │
```

---

### 8.3 Therapy Session with Sentiment Analysis

```
Browser             Spring Boot         Flask                OpenAI
  │                      │                │                    │
  │  POST /api/messages/therapy/{id}      │                    │
  │  body: "I feel overwhelmed"           │                    │
  │                      │               │                    │
  │                      │── POST /predict ──►                │
  │                      │  { text: "I feel overwhelmed" }    │
  │                      │◄──────────────│                    │
  │                      │  { sentiment: "negative" }         │
  │                      │               │                    │
  │              augment: "I feel overwhelmed. [Sentiment: negative]"
  │                      │               │                    │
  │                 save augmented user message               │
  │                      │                                    │
  │                      │── POST /v1/chat/completions ──────►│
  │                      │◄──────────────────────────────────│
  │◄─────────────────────│                                    │
  │  GPT reply (therapist tone)                               │
```

---

### 8.4 Local Healthcare Search

```
Browser                        Spring Boot              Database
  │                                 │                       │
  │  navigator.geolocation.getCurrentPosition()             │
  │  → { lat, lon }                                         │
  │                                                         │
  │── GET /api/healthcare-places/nearby?lat=&lon=&maxDistance=10
  │                                 │                       │
  │                           SELECT * FROM healthcare_places
  │                                 │◄──────────────────────│
  │                           for each place:               │
  │                             d = haversine(userLat, userLon, place.lat, place.lon)
  │                             if d <= maxDistance → include
  │◄────────────────────────────────│                       │
  │  [ HealthcarePlace, ... ]        │                       │
  │                                 │                       │
  │  Render daisyUI carousel with static hospital_N.jpg     │
```

---

## 9. Database Design

### Development (H2 in-memory)
- Schema created on startup, destroyed on shutdown
- `spring.jpa.hibernate.ddl-auto=create-drop`
- H2 web console available at `http://localhost:8080/h2-console`
- JDBC URL: `jdbc:h2:mem:myhealthpal`
- Credentials: `sa` / `""` (empty password)

### Production (PostgreSQL / Supabase)
- Connection string via `SPRING_DATASOURCE_URL` env var
- `ddl-auto=update` recommended (auto-creates/alters tables)
- Uses `PostgreSQLDialect`
- Connection pooling: default HikariCP (bundled with Spring Boot)

### Key Constraints
- `diagnoses.session_id` is unique (enforces one-to-one with Session)
- No explicit indexes defined beyond PKs and FK constraints (added by Hibernate)
- No soft-delete pattern; `DELETE` is physical

---

## 10. Security Model

> This is a **prototype-grade** security model. No production deployment should rely on it without significant hardening.

| Concern | Current State |
|---|---|
| Authentication | **None** — all API endpoints are publicly accessible |
| Authorization | **None** — any caller can read/modify any user or session by ID |
| API Key protection | OpenAI key is server-side (Spring env). Google keys are server-side (Next.js env). Flask key: none required. |
| CORS | Spring: configured origins only (via `cors.allowed.origins`). Flask: `origins="*"` (fully open). |
| HTTPS | Not configured in application code; must be enforced by hosting/reverse proxy |
| Input validation | No `@Valid` / Bean Validation annotations on request bodies |
| SQL injection | Not a risk — Spring Data JPA uses parameterised queries only |
| Secrets management | Loaded from `.env` via `spring.config.import`; `.env` should never be committed |

---

## 11. Environment Variables & Configuration

### Backend (`.env` / environment)
| Variable | Purpose | Example |
|---|---|---|
| `OPEN_AI_KEY` | OpenAI API key | `sk-...` |
| `FLASK_API_URL` | Flask predict endpoint | `http://localhost:6000/predict` |
| `CORS_ALLOWED_ORIGINS` | Comma-separated allowed origins | `http://localhost:3000` |
| `PORT` | Server port (default 8080) | `8080` |
| `SPRING_DATASOURCE_URL` | PostgreSQL connection string (prod) | `jdbc:postgresql://...` |
| `SPRING_DATASOURCE_USERNAME` | DB user (prod) | `postgres` |
| `SPRING_DATASOURCE_PASSWORD` | DB password (prod) | `...` |

### Frontend (`.env.local`)
| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_API_BASE_URL` | Base URL for Spring Boot API calls from the browser |
| `GOOGLE_API_KEY` | Used server-side by Next.js BFF routes (Vision + TTS) |

### AI Service (`.env`)
| Variable | Purpose |
|---|---|
| `PORT` | Flask port (default 6000) |

---

## 12. Known Design Decisions & Trade-offs

### 1. H2 vs PostgreSQL
The `application.properties` defaults to **H2 in-memory** for development convenience but the backend README and production intent point to **PostgreSQL/Supabase**. When switching, change both the datasource URL and the JPA dialect.

### 2. Blocking Reactive Client
`SentimentService` returns `Mono<String>` but `MessageService` calls `.block()` on it, making the therapy message endpoint synchronous. This works but wastes the reactive benefit and can cause thread starvation under load on a Netty reactor thread.

### 3. In-Memory Geo Filtering
`HealthcarePlaceService.findNearby()` loads the entire `healthcare_places` table and filters in Java. This is fine at small scale but will degrade with thousands of places. A production fix would use PostGIS or a native query with `earth_distance`.

### 4. CORS + Credentials Configuration
Spring's global CORS config sets `allowCredentials = true` with `allowedHeaders = "*"`. This requires the `Access-Control-Allow-Origin` response header to match exactly — wildcards are not permitted with credentials in browsers. The current setup is correct only if `cors.allowed.origins` lists exact origins.

### 5. Medical History PATCH Contract
The backend `PATCH /api/users/{id}/medical-history` controller accepts a raw `String` body (annotated `@RequestBody String medicalHistory`). The frontend calls `JSON.stringify({ medicalHistory })` which sends a JSON object string, not a plain string. The `UserService.updateMedicalHistory` call handles escaped characters, but the expected Content-Type (`text/plain` vs `application/json`) should be explicitly aligned.

### 6. Dead Code — DiagnosisService.generateAndSaveDiagnosis
The service contains a method that calls GPT to generate a diagnosis and persist it. **No controller endpoint maps to this method.** The `POST /api/diagnoses` endpoint only accepts and saves a pre-formed `Diagnosis` object.

### 7. Static Image Mapping in Healthcare Carousel
`local-services.tsx` maps places to static `hospital_N.jpg` assets by array index rather than using `place.imageUrl` from the API. Adding or reordering places in the DB will cause image mismatches.

### 8. MessageRepository in MessageController
`MessageRepository` is injected directly into `MessageController` for a conditional delete operation. This bypasses the service layer and is an inconsistency in the layered architecture.

### 9. No GPT Context Window Management
The entire session message history is forwarded to OpenAI on every message. As sessions grow long, this will hit token limits and incur increasing cost. No summarisation or truncation strategy is implemented.

### 10. No Test Coverage
Only a single Spring context-load smoke test exists. There are no unit tests for services, no integration tests for controllers, and no frontend tests.

---

## 13. Testing Strategy

### Current State
| Layer | Coverage |
|---|---|
| Backend unit tests | 0 |
| Backend integration tests | 0 |
| Backend smoke test | `contextLoads()` — confirms application context starts |
| Frontend tests | 0 |
| AI service tests | 0 |

### Recommended Testing Plan (if asked in interview)

#### Backend
- **Unit tests** for `UserService`, `SessionService`, `MessageService` using Mockito to mock JPA repositories and `GPTService`/`SentimentService`
- **Integration tests** for each controller using `@SpringBootTest` + `MockMvc` with H2 for database and WireMock for OpenAI/Flask
- Introduce `@Valid` on request bodies + Bean Validation, then test validation errors

#### Frontend
- **Component tests** with React Testing Library for form submission flows
- **E2E tests** with Playwright for the full onboarding → doctor chat journey

#### AI Service
- Unit tests for tokenisation/padding logic with known inputs
- Contract test for `/predict` response schema

---

*End of architecture document.*
