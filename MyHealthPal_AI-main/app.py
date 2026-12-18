from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib
import re
import string
import logging
import tensorflow as tf
from tensorflow.keras.models import load_model
from tensorflow.keras.preprocessing.sequence import pad_sequences
import speech_recognition as sr
import os
import tempfile
from pydub import AudioSegment

app = Flask(__name__)

CORS(app, resources={r"/*": {"origins": "*"}}, supports_credentials=True)

logging.basicConfig(level=logging.INFO)

try:
    model = load_model('sentiment_model.h5')
    app.logger.info("Keras model loaded successfully.")
except Exception as e:
    app.logger.error(f"Error loading Keras model: {e}")

try:
    tokenizer = joblib.load('tokenizer.joblib')
    app.logger.info("Tokenizer loaded successfully.")
except Exception as e:
    app.logger.error(f"Error loading tokenizer: {e}")

try:
    label_encoder = joblib.load('label_encoder.joblib')
    app.logger.info("Label encoder loaded successfully.")
except Exception as e:
    app.logger.error(f"Error loading label encoder: {e}")

def preprocess_text(text):
    text = re.sub(r'http\S+|www\S+|https\S+', '', text, flags=re.MULTILINE)
    text = re.sub(r'\@\w+|\#', '', text)
    text = text.translate(str.maketrans('', '', string.punctuation))
    text = re.sub(r'\d+', '', text)
    text = text.lower()
    return text.strip()

@app.route('/predict', methods=['POST'])
def predict():
    if not request.is_json:
        app.logger.warning("Request content type is not application/json")
        return jsonify({'error': 'Invalid content type. Expected application/json.'}), 400

    data = request.get_json()
    text = data.get('text', '')

    if not text:
        app.logger.warning("No text provided in the request.")
        return jsonify({'error': 'No text provided.'}), 400

    app.logger.info(f"Received text: {text}")

    clean_text = preprocess_text(text)
    app.logger.info(f"Cleaned text: {clean_text}")

    try:
        sequences = tokenizer.texts_to_sequences([clean_text])
        padded_sequences = pad_sequences(sequences, maxlen=100, padding='post', truncating='post')

        prediction = model.predict(padded_sequences)

        predicted_class = prediction.argmax(axis=1)[0]
        confidence = float(prediction[0][predicted_class])

        confidence_threshold = 0.65
        if confidence < confidence_threshold:
            sentiment = "neutral"
        else:
            sentiment = label_encoder.inverse_transform([predicted_class])[0]

        app.logger.info(f"Predicted sentiment: {sentiment}, Confidence: {confidence}")
    except Exception as e:
        app.logger.error(f"Error during prediction: {e}")
        return jsonify({'error': 'Error during prediction.'}), 500

    return jsonify({'sentiment': sentiment, 'confidence': confidence}), 200

@app.route('/speech-to-text', methods=['POST'])
def speech_to_text():
    if 'audio_file' not in request.files:
        return jsonify({'error': 'No audio file provided.'}), 400

    audio_file = request.files['audio_file']
    filename = audio_file.filename

    if filename == '':
        return jsonify({'error': 'No selected file.'}), 400

    allowed_mime_types = ['audio/wav', 'audio/webm', 'audio/ogg', 'audio/mpeg', 'audio/mp3']
    if audio_file.mimetype not in allowed_mime_types:
        return jsonify({'error': 'Unsupported audio format.'}), 400

    if '.' in filename:
        ext = filename.rsplit('.', 1)[-1].lower()
    else:
        mime_to_ext = {
            'audio/wav': 'wav',
            'audio/webm': 'webm',
            'audio/ogg': 'ogg',
            'audio/mpeg': 'mp3',
            'audio/mp3': 'mp3'
        }
        ext = mime_to_ext.get(audio_file.mimetype, 'wav')

    try:
        with tempfile.NamedTemporaryFile(suffix=f".{ext}", delete=False) as temp_uploaded:
            temp_uploaded_path = temp_uploaded.name
            audio_file.save(temp_uploaded_path)

        with tempfile.NamedTemporaryFile(suffix=".wav", delete=False) as temp_wav:
            temp_wav_path = temp_wav.name

        try:
            audio = AudioSegment.from_file(temp_uploaded_path, format=ext)
            audio.export(temp_wav_path, format="wav")
        except Exception as conversion_error:
            return jsonify({'error': 'Failed to convert audio file to WAV format.'}), 400

        recognizer = sr.Recognizer()
        try:
            with sr.AudioFile(temp_wav_path) as source:
                audio_data = recognizer.record(source)
                text = recognizer.recognize_google(audio_data)
            return jsonify({'text': text})
        except sr.UnknownValueError:
            return jsonify({'error': "Could not understand the audio."}), 400
        except sr.RequestError as e:
            return jsonify({'error': f"Recognition service error: {e}"}), 500

    except Exception as e:
        return jsonify({'error': 'An unexpected error occurred while processing the audio file.'}), 500

    finally:
        if 'temp_uploaded_path' in locals() and os.path.exists(temp_uploaded_path):
            os.remove(temp_uploaded_path)
        if 'temp_wav_path' in locals() and os.path.exists(temp_wav_path):
            os.remove(temp_wav_path)

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=6000, debug=True)
