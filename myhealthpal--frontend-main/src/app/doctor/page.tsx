"use client";

import Navbar from "@/components/navbar/navbar";
import DoctorChat from "@/components/doctor/doctor";
import ErrorBoundary from "@/components/ErrorBoundary";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import spigniv from "@/assets/face/spigniv.png";
import Image from "next/image";

export default function AIDoctorPage() {
  const router = useRouter();
  const [sessionId, setSessionId] = useState<number | null>(null);

  useEffect(() => {
    const query = new URLSearchParams(window.location.search);
    const sessionIdParam = query.get("sessionId");
    if (sessionIdParam) {
      setSessionId(Number(sessionIdParam));
    } else {
      router.push("/");
    }
  }, [router]);

  return (
    <div className="flex flex-col h-screen w-full max-w-[80%] m-auto">
      <Navbar />
      <div className="flex flex-col h-full justify-center items-center gap-6 mt-8">
        <div className="flex flex-col gap-2 items-center text-center">
          <Image
            src={spigniv}
            alt="Spigniv AI Doctor"
            className="h-20 w-20 object-contain rounded-full border-4 border-mylightblue"
          />
          <h1 className="text-xl font-semibold text-myblue">
            Hello! I&apos;m Spigniv, your AI Doctor
          </h1>
          <p className="text-sm text-gray-500 max-w-md">
            Describe your symptoms below and I&apos;ll provide guidance and an assessment.
          </p>
        </div>
        {sessionId ? (
          <div className="relative w-full h-full">
            <ErrorBoundary>
              <DoctorChat sessionId={sessionId} />
            </ErrorBoundary>
          </div>
        ) : (
          <div className="w-8 h-8 border-2 border-myblue border-t-transparent rounded-full animate-spin" />
        )}
      </div>
    </div>
  );
}
