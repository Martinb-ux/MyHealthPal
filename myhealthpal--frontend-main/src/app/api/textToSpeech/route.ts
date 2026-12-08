import { NextResponse } from 'next/server';
import axios from 'axios';

export async function POST(req: Request) {
  try {
    const { text, languageCode, voiceName, audioEncoding, audioConfig } = await req.json();

    if (!text || !languageCode || !audioEncoding || !audioConfig) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const apiKey = process.env.GOOGLE_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        { error: 'Google API key is not configured.' },
        { status: 500 }
      );
    }

    const url = `https://texttospeech.googleapis.com/v1/text:synthesize?key=${apiKey}`;

    const response = await axios.post(
      url,
      {
        input: { text },
        voice: { languageCode, name: voiceName },
        audioConfig: {
          audioEncoding,
          speakingRate: audioConfig.speakingRate,
          pitch: audioConfig.pitch,
          volumeGainDb: audioConfig.volumeGainDb,
        },
      },
      { headers: { 'Content-Type': 'application/json' } }
    );

    return NextResponse.json(response.data, { status: 200 });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Failed to process text-to-speech request';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
