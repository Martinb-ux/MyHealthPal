"use client";

import Navbar from "@/components/navbar/navbar";
import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function MedicalAssessment() {
  const router = useRouter();
  const [userId, setUserId] = useState<string | null>(null);

  useEffect(() => {
    const query = new URLSearchParams(window.location.search);
    const userId = query.get("userId");
    if (userId) {
      setUserId(userId);
    } else {
      router.push("/assessment-user");
    }
  }, [router]);

  const [formData, setFormData] = useState({
    condition: "",
    activity: "",
    diet: "",
    smoking: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.target as HTMLFormElement;

    if (form.checkValidity()) {
      setLoading(true);
      setError(null);

      const medicalHistory = `
        Pre-existing Conditions: ${formData.condition}
        Physical Activity Level: ${formData.activity}
        Dietary Habits: ${formData.diet}
        Smoking/Alcohol Use: ${formData.smoking}
      `;

      try {
        if (!userId) throw new Error("User ID not found");

        const response = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/api/users/${userId}/medical-history`, {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ medicalHistory }),
        });

        if (!response.ok) {
          throw new Error("Failed to update medical history");
        }

        await response.json();

        const sessionResponse = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/api/sessions?userId=${userId}`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            completed: false,
            sessionType: "DOCTOR",
          }),
        });

        if (!sessionResponse.ok) {
          throw new Error("Failed to create session");
        }

        const sessionData = await sessionResponse.json();
        router.push(`/doctor?sessionId=${sessionData.id}`);
      } catch (err: unknown) {
        setError(err instanceof Error ? err.message : "Something went wrong.");
      } finally {
        setLoading(false);
      }
    } else {
      form.reportValidity();
    }
  };

  const selectClass = "select select-bordered w-full focus:bg-white focus:outline-none";
  const labelClass = "text-xs font-medium text-gray-600 mb-1";

  return (
    <div className="flex flex-col h-screen w-full max-w-[80%] m-auto">
      <Navbar />
      <div className="h-full w-full flex flex-col items-center justify-center gap-4">
        <div className="w-full max-w-md bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
          <div className="flex items-center gap-2 mb-6">
            <div className="flex gap-1">
              <div className="w-8 h-1.5 rounded-full bg-gray-200" />
              <div className="w-8 h-1.5 rounded-full bg-myblue" />
            </div>
            <span className="text-xs text-gray-400">Step 2 of 2</span>
          </div>

          <h1 className="text-xl font-semibold text-myblue mb-6">Your Health &amp; Lifestyle</h1>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div>
              <p className={labelClass}>Pre-existing Conditions</p>
              <textarea
                name="condition"
                className="textarea textarea-bordered w-full focus:bg-white focus:outline-none text-sm"
                placeholder="e.g. diabetes, hypertension, asthma..."
                required
                value={formData.condition}
                onChange={handleChange}
              />
            </div>

            <div>
              <p className={labelClass}>Physical Activity Level</p>
              <select name="activity" className={selectClass} value={formData.activity} onChange={handleChange} required>
                <option value="" disabled>Select activity level</option>
                <option value="Sedentary">Sedentary (little to no activity)</option>
                <option value="Lightly Active">Light (1-3 days/week)</option>
                <option value="Moderately Active">Moderate (3-5 days/week)</option>
                <option value="Very Active">Very Active (6-7 days/week)</option>
                <option value="Intense">Intense (high intensity or physical job)</option>
              </select>
            </div>

            <div>
              <p className={labelClass}>Dietary Habits</p>
              <select name="diet" className={selectClass} value={formData.diet} onChange={handleChange} required>
                <option value="" disabled>Select dietary habits</option>
                <option value="Very Healthy">Very Healthy</option>
                <option value="Healthy">Healthy</option>
                <option value="Moderate">Moderate</option>
                <option value="Unhealthy">Unhealthy</option>
                <option value="Very Unhealthy">Very Unhealthy</option>
              </select>
            </div>

            <div>
              <p className={labelClass}>Smoking / Alcohol Use</p>
              <select name="smoking" className={selectClass} value={formData.smoking} onChange={handleChange} required>
                <option value="" disabled>Select usage</option>
                <option value="None">None</option>
                <option value="Occasional">Occasional</option>
                <option value="Regular">Regular</option>
                <option value="Heavy">Heavy</option>
              </select>
            </div>

            {error && (
              <div className="flex items-center gap-2 bg-red-50 border border-red-200 text-red-600 text-xs rounded-lg px-4 py-3">
                <svg xmlns="http://www.w3.org/2000/svg" height="16px" viewBox="0 -960 960 960" width="16px" fill="currentColor"><path d="M480-280q17 0 28.5-11.5T520-320q0-17-11.5-28.5T480-360q-17 0-28.5 11.5T440-320q0 17 11.5 28.5T480-280Zm-40-160h80v-240h-80v240Zm40 360q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Z"/></svg>
                {error}
              </div>
            )}

            <button type="submit" className="btn bg-myblue hover:bg-blue-700 border-none rounded-full text-white w-full mt-2" disabled={loading}>
              {loading ? <span className="loading loading-spinner loading-sm" /> : "Submit →"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}