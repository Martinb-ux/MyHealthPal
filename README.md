# MyHealthPal - Virtual Healthcare Platform

> An all-in-one virtual health platform providing AI-powered medical advice, empathetic mental health support, and dynamic healthcare location services.

**Built for CodeJam Hackathon** 🏆

---

## 🎯 Project Overview

MyHealthPal is a comprehensive healthcare solution with three core features:

1. **AI Medical Doctor** - Instant medical advice powered by OpenAI GPT with medicine recognition via Google Vision API
2. **Mental Health Therapist** - Sentiment-aware digital therapist with speech I/O (94% emotion detection accuracy)
3. **Healthcare Locator** - Geolocation-based clinic finder with dynamic radius filtering

---

## 🏗️ Architecture

### Technology Stack

| Component | Technology | Port |
|-----------|-----------|------|
| **Frontend** | Next.js 15 (TypeScript) + Tailwind CSS + DaisyUI | 3000 |
| **Backend** | Spring Boot 3.4.0 (Java 21) | 8080 |
| **AI/ML API** | Flask (Python) + TensorFlow | 6000 |
| **Database** | PostgreSQL (Supabase or Local) | 5432 |

### System Components

```
┌─────────────────────────────────────────────────────────────┐
│                    MYHEALTHPAL PLATFORM                     │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  ┌──────────────────┐         ┌──────────────────┐        │
│  │   Next.js (FE)   │────────▶│  Spring Boot (BE)│        │
│  │   Port: 3000     │         │   Port: 8080     │        │
│  └──────────────────┘         └──────────────────┘        │
│           │                            │                   │
│           │                            │                   │
│           │                    ┌───────▼─────────┐         │
│           │                    │   PostgreSQL    │         │
│           │                    │   Port: 5432    │         │
│           │                    └─────────────────┘         │
│           │                                                 │
│           │                    ┌─────────────────┐         │
│           └───────────────────▶│  Flask ML API   │         │
│                                │   Port: 6000    │         │
│                                └─────────────────┘         │
│                                                             │
│  External APIs:                                            │
│  • OpenAI GPT-3.5-turbo (Medical advice)                  │
│  • Google Cloud Vision (Medicine recognition)              │
│  • Google Cloud TTS (Text-to-Speech)                      │
└─────────────────────────────────────────────────────────────┘
```

---

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

### Required Software

- **Node.js** 18+ and npm
- **Python** 3.9+ and pip
- **Java** 21 (JDK)
- **PostgreSQL** 14+ (or Supabase account)
- **ffmpeg** (for audio processing in Flask API)

### Required API Keys

1. **OpenAI API Key** - [Get it here](https://platform.openai.com/api-keys)
2. **Google Cloud API Key** - [Enable Vision & TTS APIs](https://console.cloud.google.com/)

### Installation Commands

**macOS:**
```bash
# Install Homebrew dependencies
brew install node python@3.11 openjdk@21 postgresql@14 ffmpeg

# Set Java 21 as default
export JAVA_HOME=$(/usr/libexec/java_home -v 21)
```

**Ubuntu/Debian:**
```bash
sudo apt update
sudo apt install nodejs npm python3 python3-pip openjdk-21-jdk postgresql ffmpeg
```

**Windows:**
- Download Node.js from [nodejs.org](https://nodejs.org/)
- Download Python from [python.org](https://www.python.org/)
- Download Java 21 from [Oracle](https://www.oracle.com/java/technologies/downloads/)
- Download PostgreSQL from [postgresql.org](https://www.postgresql.org/download/)
- Download ffmpeg from [ffmpeg.org](https://ffmpeg.org/download.html)

---

## 🚀 Quick Start Guide

### Step 1: Clone/Copy Project

You already have the three components:
- `MyHealthPal_AI-main` (Flask ML API)
- `MyHealthPal--Backend-main` (Spring Boot backend)
- `myhealthpal--frontend-main` (Next.js frontend)

### Step 2: Set Up PostgreSQL Database

**Option A: Local PostgreSQL**

```bash
# Start PostgreSQL service
# macOS:
brew services start postgresql@14

# Ubuntu/Linux:
sudo systemctl start postgresql

# Create database
psql postgres
CREATE DATABASE myhealthpal;
CREATE USER myhealthpal_user WITH PASSWORD 'your_secure_password';
GRANT ALL PRIVILEGES ON DATABASE myhealthpal TO myhealthpal_user;
\q
```

**Option B: Supabase (Cloud PostgreSQL)**

1. Go to [supabase.com](https://supabase.com) and create a free account
2. Create a new project
3. Get your connection string from Settings > Database
4. Use the connection string in your backend `.env` file

### Step 3: Configure Environment Variables

#### Flask AI API

```bash
cd MyHealthPal_AI-main
cp .env.example .env
# Edit .env if needed (defaults are fine for local development)
```

#### Spring Boot Backend

```bash
cd MyHealthPal--Backend-main/my-health-pal
cp .env.example .env
```

Edit `.env` and add your configuration:

```properties
# Database (adjust for your PostgreSQL setup)
SPRING_DATASOURCE_URL=postgresql://localhost:5432/myhealthpal
SPRING_DATASOURCE_USERNAME=myhealthpal_user
SPRING_DATASOURCE_PASSWORD=your_secure_password

# OpenAI API Key (REQUIRED)
OPEN_AI_KEY=sk-your-openai-api-key-here

# Flask API URL (default is fine for local dev)
FLASK_API_URL=http://localhost:6000/predict

# Server port
PORT=8080
```

#### Next.js Frontend

```bash
cd myhealthpal--frontend-main
cp .env.example .env.local
```

Edit `.env.local`:

```env
# Backend API URL
NEXT_PUBLIC_API_BASE_URL=http://localhost:8080

# Google Cloud API Key (REQUIRED for Vision and TTS)
GOOGLE_API_KEY=your-google-cloud-api-key-here
```

### Step 4: Install Dependencies

**Terminal 1: Flask AI API**

```bash
cd MyHealthPal_AI-main
python3 -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
```

**Terminal 2: Spring Boot Backend**

```bash
cd MyHealthPal--Backend-main/my-health-pal
./gradlew build  # On Windows: gradlew.bat build
```

**Terminal 3: Next.js Frontend**

```bash
cd myhealthpal--frontend-main
npm install
```

### Step 5: Start All Services

You'll need **3 terminal windows** running simultaneously:

**Terminal 1: Start Flask AI API (Port 6000)**

```bash
cd MyHealthPal_AI-main
source venv/bin/activate  # On Windows: venv\Scripts\activate
python app.py
```

Expected output:
```
Loading Keras model...
Keras model loaded successfully.
Loading tokenizer...
Tokenizer loaded successfully.
Loading label encoder...
Label encoder loaded successfully.
 * Running on http://0.0.0.0:6000
```

**Terminal 2: Start Spring Boot Backend (Port 8080)**

```bash
cd MyHealthPal--Backend-main/my-health-pal
./gradlew bootRun
```

Expected output:
```
Tomcat started on port 8080
Started MyHealthPalApplication
```

**Terminal 3: Start Next.js Frontend (Port 3000)**

```bash
cd myhealthpal--frontend-main
npm run dev
```

Expected output:
```
- Local:        http://localhost:3000
- Network:      http://192.168.x.x:3000
```

### Step 6: Access the Application

Open your browser and navigate to:

**🌐 http://localhost:3000**

---

## 🎮 Using the Platform

### 1. Complete User Assessment

- Navigate to "Get Started" on the landing page
- Fill in your personal information (name, email, age, gender)
- Complete medical history questionnaire

### 2. AI Medical Doctor (Spigniv)

- Go to "Doctor AI" from the navigation
- Describe your symptoms in the chat
- Use the camera icon to scan medicine labels for detailed information
- Get AI-powered medical advice

### 3. Mental Health Therapist (Pal-Chat)

- Navigate to "Therapist" from the menu
- Click the microphone and speak your concerns
- The AI analyzes your sentiment (happy/sad/neutral) with 94% accuracy
- Listen to empathetic spoken responses with Text-to-Speech

### 4. Find Nearby Clinics

- Go to "Local Healthcare Services"
- Allow location access when prompted
- Adjust the search radius (1-10 km)
- View nearby healthcare facilities with Google Maps links

---

## 🔧 Troubleshooting

### Common Issues

**Issue: Flask API fails to start - "No module named 'tensorflow'"**

Solution:
```bash
cd MyHealthPal_AI-main
source venv/bin/activate
pip install --upgrade pip
pip install -r requirements.txt
```

**Issue: Spring Boot fails - "Unable to connect to database"**

Solution:
1. Verify PostgreSQL is running: `pg_isready`
2. Check your database credentials in `.env`
3. Ensure the database exists: `psql -l | grep myhealthpal`

**Issue: Frontend can't connect to backend - "Network Error"**

Solution:
1. Verify backend is running on port 8080
2. Check `NEXT_PUBLIC_API_BASE_URL` in `.env.local`
3. Ensure CORS is configured correctly in backend

**Issue: Speech recognition not working**

Solution:
1. Ensure you're using Chrome or Edge (best Web Speech API support)
2. Allow microphone permissions when prompted
3. Check browser console for errors

**Issue: Medicine recognition not working**

Solution:
1. Verify `GOOGLE_API_KEY` is set in frontend `.env.local`
2. Ensure Google Cloud Vision API is enabled in your GCP project
3. Check browser console for API errors

---

## 📊 API Endpoints Reference

### Backend (Spring Boot - Port 8080)

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/users` | Create new user |
| PATCH | `/api/users/{id}/medical-history` | Update medical history |
| POST | `/api/sessions?userId={id}` | Create doctor session |
| POST | `/api/sessions/therapy` | Create therapy session |
| GET | `/api/messages/session/{id}` | Get session messages |
| POST | `/api/messages/{sessionId}` | Send doctor message |
| POST | `/api/messages/therapy/{sessionId}` | Send therapy message |
| GET | `/api/healthcare-places/nearby` | Find nearby clinics |

### Flask ML API (Port 6000)

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/predict` | Analyze sentiment from text |
| POST | `/speech-to-text` | Convert audio to text |

---

## 🧪 Testing the Platform

### Quick Health Check

```bash
# Test Flask API
curl -X POST http://localhost:6000/predict \
  -H "Content-Type: application/json" \
  -d '{"text": "I am feeling great today!"}'

# Expected: {"sentiment": "happy", "confidence": 0.87}

# Test Spring Boot Backend
curl http://localhost:8080/actuator/health

# Test Frontend
curl http://localhost:3000
```

---

## 📦 Project Structure

```
MyHealthPal/
├── MyHealthPal_AI-main/              # Flask ML API (Sentiment Analysis)
│   ├── app.py                        # Main Flask application
│   ├── sentiment_analysis.py         # ML model training script
│   ├── sentiment_model.h5            # Trained TensorFlow model (23MB)
│   ├── tokenizer.joblib              # Text tokenizer
│   ├── label_encoder.joblib          # Label encoder
│   ├── requirements.txt              # Python dependencies
│   └── .env.example                  # Environment template
│
├── MyHealthPal--Backend-main/        # Spring Boot Backend
│   └── my-health-pal/
│       ├── src/main/java/com/my_health_pal/
│       │   ├── controller/           # REST Controllers (7 files)
│       │   ├── service/              # Business Logic (7 files)
│       │   ├── model/                # JPA Entities (5 files)
│       │   ├── repository/           # Data Access (5 files)
│       │   ├── dto/                  # Data Transfer Objects
│       │   └── config/               # Configuration classes
│       ├── src/main/resources/
│       │   └── application.properties # App configuration
│       ├── build.gradle              # Gradle build file
│       └── .env.example              # Environment template
│
└── myhealthpal--frontend-main/       # Next.js Frontend
    ├── src/
    │   ├── app/                      # Next.js pages (App Router)
    │   │   ├── page.tsx              # Landing page
    │   │   ├── doctor/               # Medical AI chat
    │   │   ├── therapist/            # Mental health chat
    │   │   ├── local-healthcare/     # Clinic finder
    │   │   ├── assessment-user/      # User info form
    │   │   ├── assessment-medical/   # Medical history form
    │   │   └── api/                  # API routes (TTS, Vision)
    │   ├── components/               # React components
    │   └── assets/                   # Images and icons
    ├── package.json                  # npm dependencies
    ├── next.config.ts                # Next.js configuration
    └── .env.example                  # Environment template
```

---

## 🎓 Key Features & Technologies

### Machine Learning

- **Custom Neural Network**: Trained on 1.6M tweets (Sentiment140 dataset)
- **Architecture**: Embedding → Global Average Pooling → Dense layers with dropout
- **Accuracy**: 94% sentiment detection (Happy/Sad/Neutral)
- **Preprocessing**: URL/mention/hashtag removal, lowercasing, tokenization

### AI Integration

- **OpenAI GPT-3.5-turbo**: Conversational medical advice and therapy responses
- **Google Cloud Vision API**: OCR for medicine label recognition
- **Google Cloud Text-to-Speech**: Natural-sounding voice output for therapist

### Geolocation

- **Haversine Formula**: Calculates distance between coordinates
- **Dynamic Filtering**: Adjustable radius search (1-10 km)
- **Google Maps Integration**: Direct navigation links to clinics

---

## 🚨 Important Notes

### Security Considerations

1. **Never commit `.env` files** - They contain sensitive API keys
2. **API Keys in .gitignore** - Verify before pushing to GitHub
3. **HTTPS in Production** - Always use HTTPS for deployed versions
4. **Database Credentials** - Use strong passwords and rotate regularly

### Limitations

- **Not for Medical Emergencies**: This is a demo/educational platform
- **AI Accuracy**: While sentiment analysis is 94% accurate, AI medical advice is not a substitute for professional healthcare
- **Demo API Keys**: You need your own OpenAI and Google Cloud API keys

### Performance Tips

1. **TensorFlow Model Loading**: First request to `/predict` may be slow (model warm-up)
2. **OpenAI Rate Limits**: Free tier has request limits - consider upgrading
3. **Database Connections**: HikariCP pool configured for optimal performance

---

## 📝 Development Notes

### Database Schema

Tables are auto-generated by Spring Boot JPA:

- `users` - User profiles (id, name, email, age, gender, medical_history)
- `sessions` - Chat sessions (id, user_id, type, start_time, end_time)
- `messages` - Chat messages (id, session_id, sender, content, timestamp)
- `diagnoses` - AI diagnoses (id, session_id, diagnosis_text, created_at)
- `healthcare_places` - Clinics (id, name, address, latitude, longitude)

### Updating Dependencies

```bash
# Flask API
pip list --outdated
pip install --upgrade package_name

# Spring Boot
./gradlew dependencyUpdates

# Frontend
npm outdated
npm update
```

---

## 🏆 Built For CodeJam

This project was created for the CodeJam hackathon with the goal of making healthcare more accessible through AI and modern web technologies.

**Team**: Built with passion for better healthcare accessibility! 🚀

---

## 📄 License

This project was created for educational/hackathon purposes. All AI models and APIs used are subject to their respective terms of service.

---

## 🆘 Need Help?

If you encounter issues:

1. Check the **Troubleshooting** section above
2. Verify all environment variables are set correctly
3. Ensure all three services are running
4. Check the console/terminal logs for error messages

---

**Happy Coding! Good luck with CodeJam! 🎉**
