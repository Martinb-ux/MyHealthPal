# API Reference

Complete reference for all MyHealthPal API endpoints.

## Spring Boot Backend (Port 8080)

### Users

#### Create User
```
POST /api/users
```
Request body:
```json
{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@example.com",
  "age": 25,
  "gender": "Male"
}
```
Response: `201 Created` with user object including `id`.

#### Update Medical History
```
PATCH /api/users/{id}/medical-history
```
Request body:
```json
{
  "medicalHistory": "No known allergies. History of asthma."
}
```
Response: `200 OK` with updated user object.

---

### Sessions

#### Create Doctor Session
```
POST /api/sessions?userId={id}
```
Response: `201 Created`
```json
{
  "id": 42,
  "userId": 1,
  "type": "DOCTOR",
  "createdAt": "2026-09-01T12:00:00"
}
```

#### Create Therapy Session
```
POST /api/sessions/therapy?userId={id}
```
Response: `201 Created` with session object (type: `THERAPY`).

---

### Messages

#### Get Session Messages
```
GET /api/messages/session/{sessionId}
```
Response: `200 OK`
```json
[
  {
    "id": 1,
    "sessionId": 42,
    "sender": "USER",
    "content": "I have a headache.",
    "timestamp": "2026-09-01T12:01:00"
  },
  {
    "id": 2,
    "sessionId": 42,
    "sender": "AI",
    "content": "I understand you're experiencing a headache...",
    "timestamp": "2026-09-01T12:01:05"
  }
]
```

#### Send Doctor Message
```
POST /api/messages/{sessionId}
```
Request body:
```json
{
  "content": "I have a sore throat and fever."
}
```
Response: `200 OK` with AI reply message object.

#### Send Therapy Message
```
POST /api/messages/therapy/{sessionId}
```
Request body:
```json
{
  "content": "I've been feeling anxious lately.",
  "sentiment": "sad"
}
```
Response: `200 OK` with empathetic AI reply.

---

### Diagnoses

#### Get Session Diagnosis
```
GET /api/diagnoses/session/{sessionId}
```
Response: `200 OK`
```json
{
  "id": 5,
  "sessionId": 42,
  "diagnosisText": "Based on your symptoms...",
  "createdAt": "2026-09-01T12:05:00"
}
```

---

### Healthcare Places

#### Find Nearby Places
```
GET /api/healthcare-places/nearby?latitude={lat}&longitude={lon}&maxDistance={km}
```
Parameters:
- `latitude` — user's latitude (float)
- `longitude` — user's longitude (float)
- `maxDistance` — search radius in km (default: 3)

Response: `200 OK`
```json
[
  {
    "id": 1,
    "name": "City Medical Center",
    "address": "123 Health St",
    "latitude": 48.8566,
    "longitude": 2.3522,
    "imageUrl": "hospital_1.jpg"
  }
]
```

---

## Flask ML API (Port 6000)

### Sentiment Analysis

#### Predict Sentiment
```
POST /predict
```
Request body:
```json
{
  "text": "I feel really anxious and overwhelmed today."
}
```
Response: `200 OK`
```json
{
  "sentiment": "sad",
  "confidence": 0.91
}
```
Possible sentiment values: `happy`, `sad`, `neutral`

---

### Speech to Text

#### Transcribe Audio
```
POST /speech-to-text
```
Request: `multipart/form-data` with audio file field `audio`.

Response: `200 OK`
```json
{
  "text": "I have been feeling very tired lately."
}
```

---

## Next.js API Routes (Port 3000)

### Vision (Google Cloud Vision proxy)

#### Analyze Image
```
POST /api/vision
```
Request body:
```json
{
  "image": "<base64-encoded-image-data>"
}
```
Response: `200 OK`
```json
{
  "text": "Paracetamol 500mg tablets. Take 1-2 tablets..."
}
```

---

### Text to Speech (Google Cloud TTS proxy)

#### Synthesize Speech
```
POST /api/textToSpeech
```
Request body:
```json
{
  "text": "Take care of yourself. I'm here to help."
}
```
Response: `200 OK`
```json
{
  "audioContent": "<base64-encoded-mp3>"
}
```

---

## Error Responses

All endpoints return standard error responses:

```json
{
  "error": "Description of what went wrong",
  "status": 400
}
```

Common status codes:
- `400` — Bad request (missing or invalid fields)
- `404` — Resource not found
- `500` — Internal server error
