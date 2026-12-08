"use client";

import React, { useState } from "react";
import Navbar from "@/components/navbar/navbar";

export default function TextToSpeechPage() {
  const [text, setText] = useState("");
  const [audioSrc, setAudioSrc] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!text.trim()) return;

    setLoading(true);
    setError(null);
    setAudioSrc(null);

    try {
      const response = await fetch("/api/textToSpeech", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text,
          voiceType: "Journey",
          languageCode: "en-US",
          voiceName: "en-US-Journey-F",
          audioEncoding: "MP3",
          audioConfig: {
            speakingRate: 0.92,
            pitch: -0.5,
            volumeGainDb: 0.0,
          },
        }),
      });

      if (!response.ok) throw new Error("Failed to synthesize speech.");

      const data = await response.json();
      setAudioSrc(`data:audio/mp3;base64,${data.audioContent}`);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "An error occurred.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen w-full max-w-[80%] m-auto">
      <Navbar />
      <div className="flex flex-col items-center justify-center flex-1 gap-6 py-16">
        <div className="w-full max-w-lg bg-white rounded-2xl shadow-sm border border-gray-100 p-8 flex flex-col gap-5">
          <div>
            <h1 className="text-xl font-semibold text-myblue">Text to Speech</h1>
            <p className="text-xs text-gray-400 mt-1">Type any text and hear it spoken aloud.</p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Enter text to synthesize..."
              rows={5}
              className="textarea textarea-bordered w-full focus:bg-white focus:outline-none text-sm resize-none"
              required
            />

            {error && (
              <p className="text-xs text-red-500">{error}</p>
            )}

            <button
              type="submit"
              disabled={loading || !text.trim()}
              className="btn bg-myblue hover:bg-blue-700 border-none rounded-full text-white w-full"
            >
              {loading ? <span className="loading loading-spinner loading-sm" /> : "Generate Speech"}
            </button>
          </form>

          {audioSrc && (
            <div className="flex flex-col gap-2">
              <p className="text-xs text-gray-400 font-medium">Output</p>
              <audio controls className="w-full">
                <source src={audioSrc} type="audio/mpeg" />
                Your browser does not support the audio element.
              </audio>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
