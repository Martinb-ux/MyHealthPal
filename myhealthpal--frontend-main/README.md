# MyHealthPal Frontend - Next.js Application

Modern, responsive healthcare platform built with Next.js 15, TypeScript, and Tailwind CSS.

## Features

- **AI Medical Doctor (Spigniv)**: Chat interface with medicine recognition via camera
- **Mental Health Therapist (Pal-Chat)**: Voice-enabled therapy with sentiment analysis
- **Healthcare Locator**: Find nearby clinics using geolocation
- **User Assessment**: Collect demographics and medical history
- **Responsive Design**: Mobile-friendly with Tailwind CSS + DaisyUI

## Quick Start

```bash
# Install dependencies
npm install

# Copy environment template
cp .env.example .env.local

# Edit .env.local and add your API keys

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Environment Variables

Required in `.env.local`:

```env
# Backend API URL
NEXT_PUBLIC_API_BASE_URL=http://localhost:8080

# Google Cloud API Key (for Vision and Text-to-Speech)
GOOGLE_API_KEY=your-google-cloud-api-key
```

## Project Structure

```
src/
├── app/                      # Next.js App Router pages
│   ├── page.tsx              # Landing page
│   ├── doctor/               # Medical AI chat
│   ├── therapist/            # Mental health chat
│   ├── local-healthcare/     # Clinic finder
│   ├── assessment-user/      # User info form
│   └── assessment-medical/   # Medical history form
├── components/               # React components
└── assets/                   # Images and icons
```

## Key Pages

- `/` - Landing page
- `/assessment-user` - User information collection
- `/assessment-medical` - Medical history form
- `/doctor?sessionId=X` - AI Medical Doctor chat
- `/therapist` - Mental Health Therapist with voice
- `/local-healthcare` - Find nearby clinics

## Tech Stack

- Next.js 15 (App Router)
- React 19 RC
- TypeScript 5
- Tailwind CSS 3
- DaisyUI 4
- TensorFlow.js (hand detection)
- Google Cloud APIs (Vision, TTS)

## Browser Support

- **Best experience**: Chrome, Edge (for Web Speech API)
- Safari and Firefox have limited speech recognition support

## Build for Production

```bash
npm run build
npm start
```
