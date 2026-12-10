'use client';

import { useRef, useEffect, useState } from 'react';
import * as tf from '@tensorflow/tfjs';
import * as handpose from '@tensorflow-models/handpose';
import '@tensorflow/tfjs-backend-webgl';
import Navbar from '@/components/navbar/navbar';

export default function VideoPage() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [alertShown, setAlertShown] = useState(false);
  const [visionResult, setVisionResult] = useState<string | null>(null);
  const [modelLoading, setModelLoading] = useState(true);
  let detectionStartTime: number | null = null;

  useEffect(() => {
    let animationFrameId: number;
    let model: handpose.HandPose;

    const loadModel = async () => {
      await tf.ready();
      model = await handpose.load();
      setModelLoading(false);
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
              captureFrame();
            }
          } else {
            detectionStartTime = null;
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
        canvas.toBlob((blob) => { if (blob) sendImageToVisionAPI(blob); }, 'image/jpeg', 0.95);
      }
    };

    const sendImageToVisionAPI = async (imageBlob: Blob) => {
      const reader = new FileReader();
      reader.onloadend = async () => {
        const base64data = (reader.result as string).split(',')[1];
        try {
          const response = await fetch('/api/vision', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ imageContent: base64data }),
          });
          const result = await response.json();
          if (response.ok) {
            const textAnnotations = result.responses[0]?.textAnnotations || [];
            const detectedText = textAnnotations
              .map((item: { description: string }) => item.description)
              .join(' ');
            setVisionResult(detectedText || 'No text detected.');
          } else {
            setVisionResult(`Error: ${result.error}`);
          }
        } catch {
          setVisionResult('Error calling Vision API.');
        }
      };
      reader.readAsDataURL(imageBlob);
    };

    loadModel();

    return () => {
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
      if (videoRef.current?.srcObject) {
        (videoRef.current.srcObject as MediaStream).getTracks().forEach((t) => t.stop());
      }
    };
  }, [alertShown]);

  return (
    <div className="flex flex-col min-h-screen w-full max-w-[80%] m-auto">
      <Navbar />
      <div className="flex flex-col items-center justify-center flex-1 gap-5 py-10">
        {modelLoading && (
          <div className="flex items-center gap-2 text-sm text-gray-400">
            <div className="w-4 h-4 border-2 border-myblue border-t-transparent rounded-full animate-spin" />
            Loading hand detection model...
          </div>
        )}
        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted
          className="w-full max-w-[500px] rounded-xl border-2 border-gray-200 shadow-md"
        />
        <div className="w-full max-w-[500px] max-h-72 overflow-y-auto bg-white border border-gray-100 rounded-xl p-4 shadow-sm">
          <h3 className="text-sm font-semibold text-gray-600 mb-2">Detected Text</h3>
          <pre className="text-xs text-gray-700 font-mono whitespace-pre-wrap">{visionResult || 'No result yet.'}</pre>
        </div>
      </div>
    </div>
  );
}
