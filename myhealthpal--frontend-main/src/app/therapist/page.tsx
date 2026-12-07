/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React, { useState, useRef, useEffect } from "react";
import Image, { StaticImageData } from "next/image";

import mutedBot from "@/assets/therapist_images/mute.png";
import talkingBot1 from "@/assets/therapist_images/talk1.png";
import talkingBot2 from "@/assets/therapist_images/talk2.png";
import talkingBot4 from "@/assets/therapist_images/talk4.png";
import Navbar from "@/components/navbar/navbar";

interface Session {
  id: number;
}

interface Message {
  id: number;
  session: {
    id: number;
  };
  sender: string; // 'user' or 'Therapist'
  content: string;
  timestamp: string;
}

interface MessageResponseDto {
  userMessage: Message;
  gptResponse: Message;
}

const BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8080";

const TherapistPage: React.FC = () => {
  const [isRecording, setIsRecording] = useState(false);
  const [isBotTalking, setIsBotTalking] = useState(false);
  const [currentSequence, setCurrentSequence] = useState<StaticImageData[]>([
    mutedBot,
  ]);
  const [sequenceIndex, setSequenceIndex] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [sessionId, setSessionId] = useState<number | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const recognitionRef = useRef<SpeechRecognition | null>(null);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  const muteImage: StaticImageData = mutedBot;
  const talk1Image: StaticImageData = talkingBot1;
  const talk2Image: StaticImageData = talkingBot2;
  const talk4Image: StaticImageData = talkingBot4;

  useEffect(() => {
    const createTherapySession = async () => {
      try {
        const response = await fetch(`${BASE_URL}/api/sessions/therapy`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
        });

        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(
            errorData.message || `Server error: ${response.statusText}`
          );
        }

        const session: Session = await response.json();
        setSessionId(session.id);
      } catch (err: any) {
        setError("Failed to create therapy session. Please try again later.");
      }
    };

    createTherapySession();
  }, []);

  useEffect(() => {
    if (!isBotTalking && !isRecording && sessionId !== null) {
      // Start recording automatically when the bot stops talking
      startRecording();
    }
  }, [isBotTalking]);

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages]);

  const playTextToSpeech = async (text: string) => {
    try {
      setIsBotTalking(true);

      const response = await fetch("/api/textToSpeech", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          text,
          languageCode: "en-US",
          voiceName: "en-US-Neural2-F", // Optimized voice
          audioEncoding: "MP3",
          audioConfig: {
            speakingRate: 1.15, // Slightly slower to convey calmness
            pitch: -0.5, // Slightly deeper tone for warmth
            volumeGainDb: 0.0, // Neutral volume
          },
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to get speech audio");
      }

      const data = await response.json();
      const audioContent = data.audioContent;

      const audioBytes = atob(audioContent);
      const arrayBuffer = new ArrayBuffer(audioBytes.length);
      const uint8Array = new Uint8Array(arrayBuffer);

      for (let i = 0; i < audioBytes.length; i++) {
        uint8Array[i] = audioBytes.charCodeAt(i);
      }

      const blob = new Blob([uint8Array], { type: "audio/mp3" });
      const audioUrl = URL.createObjectURL(blob);

      const audio = new Audio(audioUrl);

      let imageInterval: NodeJS.Timeout;

      audio.onplay = () => {
        const randomImages = [talk1Image, talk2Image];
        // Shuffle the randomImages array
        for (let i = randomImages.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [randomImages[i], randomImages[j]] = [
            randomImages[j],
            randomImages[i],
          ];
        }
        // Select the first two images after shuffling
        const selectedRandomImages = randomImages.slice(0, 2);
        const sequence = [muteImage, ...selectedRandomImages, talk4Image];
        setCurrentSequence(sequence);
        setSequenceIndex(0);

        imageInterval = setInterval(() => {
          setSequenceIndex((prevIndex) => {
            const nextIndex = (prevIndex + 1) % sequence.length;
            return nextIndex;
          });
        }, 175); // Change image every 175ms
      };

      audio.onended = () => {
        setIsBotTalking(false);
        clearInterval(imageInterval);
        setCurrentSequence([muteImage]);
        setSequenceIndex(0);
      };

      audio.play();
    } catch (err) {
      console.error("Error playing text-to-speech audio:", err);
      setIsBotTalking(false);
    }
  };

  const startRecording = () => {
    if (sessionId === null) {
      setError("Session not initialized. Please refresh the page.");
      return;
    }

    setError(null);

    const SpeechRecognitionAPI =
      (window as any).SpeechRecognition ||
      (window as any).webkitSpeechRecognition;
    if (!SpeechRecognitionAPI) {
      setError("Speech Recognition API is not supported in this browser.");
      return;
    }

    const recognition = new SpeechRecognitionAPI();
    recognitionRef.current = recognition;
    recognition.lang = "en-US";
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => {
      setIsRecording(true);
    };

    recognition.onresult = async (event: SpeechRecognitionEvent) => {
      const speechResult = event.results[0][0].transcript;

      const userMessage: Message = {
        id: Date.now(),
        session: { id: sessionId! },
        sender: "You",
        content: speechResult,
        timestamp: new Date().toISOString(),
      };
      setMessages((prevMessages) => [...prevMessages, userMessage]);

      // **Add a temporary loading message from the Therapist**
      const tempMessage: Message = {
        id: Date.now() + 1, // Ensure unique ID
        session: { id: sessionId! },
        sender: "Therapist",
        content: "LOADING", // Placeholder content
        timestamp: new Date().toISOString(),
      };
      setMessages((prevMessages) => [...prevMessages, tempMessage]);

      try {
        const response = await fetch(
          `${BASE_URL}/api/messages/therapy/${sessionId}`,
          {
            method: "POST",
            headers: {
              "Content-Type": "text/plain",
            },
            body: speechResult,
          }
        );

        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(
            errorData.message || `Server error: ${response.statusText}`
          );
        }

        const data: MessageResponseDto = await response.json();
        const gptMessage: Message = {
          id: tempMessage.id, // Reuse the temporary message ID
          session: { id: sessionId! },
          sender: "Therapist",
          content: data.gptResponse.content,
          timestamp: new Date().toISOString(),
        };
        // **Replace the temporary loading message with the actual GPT response**
        setMessages((prevMessages) =>
          prevMessages.map((msg) =>
            msg.id === tempMessage.id ? gptMessage : msg
          )
        );

        await playTextToSpeech(gptMessage.content);
      } catch (err: any) {
        setError("Failed to send message. Please try again.");

        // **Remove the temporary loading message in case of error**
        setMessages((prevMessages) =>
          prevMessages.filter((msg) => msg.id !== tempMessage.id)
        );
      }
    };

    recognition.onerror = (event: SpeechRecognitionErrorEvent) => {
      setError(`Speech recognition error: ${event.error}`);
      setIsRecording(false);
    };

    recognition.onend = () => {
      setIsRecording(false);
    };

    recognition.start();
  };

  const stopRecording = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
    }
  };

  const statusLabel = isBotTalking
    ? "Speaking..."
    : isRecording
    ? "Listening..."
    : sessionId
    ? "Tap the mic to speak"
    : "Starting session...";

  return (
    <div className="flex flex-col h-screen w-full max-w-[80%] m-auto">
      <Navbar />
      <div className="flex justify-center items-center gap-10 h-full">
        <div className="flex flex-col items-center gap-3">
          <Image
            src={currentSequence[sequenceIndex]}
            alt="Pal therapist bot"
            className="w-48 h-auto"
          />
          <span className="text-xs text-gray-400 font-light">{statusLabel}</span>
        </div>

        {messages.length > 0 && (
          <div className="flex flex-col flex-1 w-full max-w-[520px] overflow-y-auto max-h-[420px] rounded-2xl border border-gray-100 shadow-sm bg-gray-50 p-4 gap-3">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${msg.sender === "You" ? "items-end" : "items-start"}`}
              >
                <span className="text-xs text-gray-400 mb-1 px-1">{msg.sender}</span>
                <div
                  className={`px-4 py-2.5 rounded-2xl text-sm max-w-[85%] ${
                    msg.sender === "You"
                      ? "bg-myblue text-white rounded-tr-sm"
                      : "bg-white text-gray-800 border border-gray-100 rounded-tl-sm shadow-sm"
                  }`}
                >
                  {msg.sender === "Therapist" && msg.content === "LOADING" ? (
                    <div className="flex space-x-1 py-1">
                      <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" />
                      <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce [animation-delay:150ms]" />
                      <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce [animation-delay:300ms]" />
                    </div>
                  ) : (
                    <p>{msg.content}</p>
                  )}
                </div>
                <span className="text-xs text-gray-300 mt-1 px-1">
                  {new Date(msg.timestamp).toLocaleTimeString()}
                </span>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>
        )}
      </div>

      <div className="flex flex-col items-center gap-2 pb-10">
        {error && (
          <p className="text-xs text-red-500">{error}</p>
        )}
        <button
          onClick={isRecording ? stopRecording : startRecording}
          disabled={isBotTalking || !sessionId}
          className={`w-16 h-16 rounded-full flex items-center justify-center shadow-md transition-all disabled:opacity-40 ${
            isRecording
              ? "bg-red-500 animate-pulse"
              : "bg-myblue hover:bg-blue-700"
          }`}
        >
          {isRecording ? (
            <svg xmlns="http://www.w3.org/2000/svg" height="28px" viewBox="0 -960 960 960" width="28px" fill="white"><path d="M320-640v320q0 17 11.5 28.5T360-280h240q17 0 28.5-11.5T640-320v-320q0-17-11.5-28.5T600-660H360q-17 0-28.5 11.5T320-640Z"/></svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" height="28px" viewBox="0 -960 960 960" width="28px" fill="white"><path d="M480-400q-50 0-85-35t-35-85v-240q0-50 35-85t85-35q50 0 85 35t35 85v240q0 50-35 85t-85 35Zm0-240Zm-40 520v-123q-104-14-172-93t-68-184h80q0 83 58.5 141.5T480-320q83 0 141.5-58.5T680-520h80q0 105-68 184t-172 93v123h-80Zm40-360q17 0 28.5-11.5T520-520v-240q0-17-11.5-28.5T480-800q-17 0-28.5 11.5T440-760v240q0 17 11.5 28.5T480-480Z"/></svg>
          )}
        </button>
      </div>
    </div>
  );
};

export default TherapistPage;
