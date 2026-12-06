# MyHealthPal AI - Sentiment Analysis API

Flask-based REST API for sentiment analysis using a custom TensorFlow neural network.

## Features

- **Sentiment Detection**: Classifies text as Happy, Sad, or Neutral with 94% accuracy
- **Speech-to-Text**: Converts audio files to text using Google Speech Recognition
- **Trained Model**: 1.6M tweets from Sentiment140 dataset

## Quick Start

```bash
# Create virtual environment
python3 -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Install ffmpeg (required for audio processing)
# macOS: brew install ffmpeg
# Ubuntu: sudo apt-get install ffmpeg

# Run the server
python app.py
```

Server will start on `http://localhost:6000`

## API Endpoints

### POST /predict
Analyze sentiment from text.

**Request:**
```json
{
  "text": "I am feeling great today!"
}
```

**Response:**
```json
{
  "sentiment": "happy",
  "confidence": 0.87
}
```

### POST /speech-to-text
Convert audio file to text.

**Request:** Multipart form data with `audio_file` field

**Response:**
```json
{
  "text": "transcribed text here"
}
```

## Model Details

- **Architecture**: Embedding → GlobalAveragePooling1D → Dense(128) → Dense(64) → Dense(3)
- **Vocabulary**: 20,000 words
- **Max Sequence Length**: 100 tokens
- **Classes**: 3 (Happy=4, Neutral=2, Sad=0)
- **Confidence Threshold**: 0.65

## Configuration

Copy `.env.example` to `.env` and adjust if needed (defaults work for local development).
