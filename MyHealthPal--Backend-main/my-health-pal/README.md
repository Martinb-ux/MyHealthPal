# MyHealthPal Backend - Spring Boot API

Spring Boot 3.4.0 backend server providing REST APIs for user management, chat sessions, AI integration, and healthcare services.

## Features

- **User Management**: Create and manage user profiles with medical history
- **AI Chat Sessions**: Support for Doctor AI and Mental Health Therapist
- **OpenAI Integration**: GPT-3.5-turbo for medical advice and therapy
- **Sentiment Analysis**: Integration with Flask ML API
- **Geolocation**: Find nearby healthcare facilities using Haversine formula
- **Database**: PostgreSQL with JPA/Hibernate

## Quick Start

```bash
# Copy environment template
cp .env.example .env

# Edit .env and add your API keys and database credentials

# Build the project
./gradlew build

# Run the application
./gradlew bootRun
```

Server will start on `http://localhost:8080`

## Environment Variables

Required in `.env`:

```properties
# Database
SPRING_DATASOURCE_URL=postgresql://localhost:5432/myhealthpal
SPRING_DATASOURCE_USERNAME=myhealthpal_user
SPRING_DATASOURCE_PASSWORD=your_password

# OpenAI API
OPEN_AI_KEY=sk-your-key-here

# Flask ML API
FLASK_API_URL=http://localhost:6000/predict

# Server
PORT=8080
```

## API Endpoints

See main project README for complete API reference.

Key endpoints:
- `/api/users` - User management
- `/api/sessions` - Chat session management
- `/api/messages/{sessionId}` - Doctor AI chat
- `/api/messages/therapy/{sessionId}` - Therapist AI chat
- `/api/healthcare-places/nearby` - Find clinics

## Database Setup

The application uses PostgreSQL. Tables are auto-created by JPA.

**Local PostgreSQL:**
```bash
createdb myhealthpal
```

**Or use Supabase** (cloud PostgreSQL) - get connection string from supabase.com

## Tech Stack

- Java 21
- Spring Boot 3.4.0
- PostgreSQL
- Gradle 8.11.1
- OpenAI GPT-3.5-turbo
