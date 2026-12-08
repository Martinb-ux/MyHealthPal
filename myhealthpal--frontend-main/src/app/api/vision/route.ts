import { NextResponse } from 'next/server';

export const POST = async (req: Request) => {
  try {
    const { imageContent } = await req.json();

    const GOOGLE_KEY = process.env.GOOGLE_API_KEY;
    if (!GOOGLE_KEY) {
      return NextResponse.json({ error: 'Google API Key not configured.' }, { status: 500 });
    }

    const visionRequestBody = {
      requests: [
        {
          image: { content: imageContent },
          features: [{ type: 'TEXT_DETECTION', maxResults: 10 }],
        },
      ],
    };

    const visionApiResponse = await fetch(
      `https://vision.googleapis.com/v1/images:annotate?key=${GOOGLE_KEY}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(visionRequestBody),
      }
    );

    const visionData = await visionApiResponse.json();

    if (!visionApiResponse.ok) {
      return NextResponse.json(
        { error: visionData.error?.message || 'Unknown error' },
        { status: visionApiResponse.status }
      );
    }

    return NextResponse.json(visionData, { status: 200 });
  } catch {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
};
