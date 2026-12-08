'use client';

import React, { useRef, useEffect, useState } from 'react';
import * as tf from '@tensorflow/tfjs';
import * as handpose from '@tensorflow-models/handpose';
import '@tensorflow/tfjs-backend-webgl';

interface CameraFeedProps {
  onVisionResult: (visionResult: string) => void;
}

const CameraFeed: React.FC<CameraFeedProps> = ({ onVisionResult }) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [alertShown, setAlertShown] = useState(false);
  let detectionStartTime: number | null = null;

  useEffect(() => {
    let animationFrameId: number;
    let model: handpose.HandPose;

    const loadModel = async () => {
      await tf.ready();
      model = await handpose.load();
      startVideo();
    };

    const startVideo = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          videoRef.current.onloadedmetadata = () => {
            videoRef.current?.play();
            detectHands();
          };
        }
      } catch {
        // Camera access denied or unavailable
      }
    };

    const detectHands = async () => {
      if (videoRef.current && model) {
        const video = videoRef.current;

        if (video.videoWidth > 0 && video.videoHeight > 0) {
          const predictions = await model.estimateHands(video);

          if (predictions.length > 0) {
            if (detectionStartTime === null) {
              detectionStartTime = Date.now();
            } else if (Date.now() - detectionStartTime >= 2000 && !alertShown) {
              setAlertShown(true);
              captureFrame(); // Capture the frame and send it to Vision API
            }
          } else {
            detectionStartTime = null; // Reset timer if no hands are detected
          }
        }
      }
      animationFrameId = requestAnimationFrame(detectHands);
    };

    const captureFrame = () => {
      if (!videoRef.current) return;

      const video = videoRef.current;

      const canvas = document.createElement('canvas');
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;

      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

        canvas.toBlob(
          (blob) => {
            if (blob) {
              sendImageToVisionAPI(blob);
            }
          },
          'image/jpeg',
          0.95
        );
      }
    };

    const sendImageToVisionAPI = async (imageBlob: Blob) => {
      const reader = new FileReader();
      reader.onloadend = async () => {
        const base64data = (reader.result as string).split(',')[1];

        try {
          const response = await fetch('/api/vision', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({ imageContent: base64data }),
          });

          const result = await response.json();

          if (response.ok) {
            const textAnnotations = result.responses[0]?.textAnnotations || [];
            const detectedText = textAnnotations
              .map((item: { description: string }) => item.description)
              .join(' ');
            onVisionResult(detectedText || 'No text detected.');
          } else {
            onVisionResult(`Error: ${result.error}`);
          }
        } catch {
          onVisionResult('Error calling Vision API.');
        }
      };
      reader.readAsDataURL(imageBlob);
    };

    loadModel();

    return () => {
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
      if (videoRef.current && videoRef.current.srcObject) {
        const tracks = (videoRef.current.srcObject as MediaStream).getTracks();
        tracks.forEach((track) => track.stop());
      }
    };
  }, [alertShown, onVisionResult]);

  return (
    <div className="flex justify-center items-center p-5 bg-gray-100">
      <div className="relative w-full max-w-[500px] rounded-xl overflow-hidden shadow-lg bg-black">
        <video ref={videoRef} autoPlay playsInline muted className="w-full h-auto block" />
        {alertShown && (
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white/95 px-8 py-5 rounded-xl shadow-xl z-10 w-4/5 max-w-sm text-center">
            <button
              onClick={() => setAlertShown(false)}
              className="absolute top-2 right-3 text-2xl font-bold text-gray-600 hover:text-gray-900 bg-transparent border-none cursor-pointer"
            >
              &times;
            </button>
            <div className="mt-4">
              <h2 className="text-lg font-semibold text-gray-800 mb-1">Medicine Detected!</h2>
              <p className="text-sm text-gray-500">Discussing with Dr. Spigniv...</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CameraFeed;
