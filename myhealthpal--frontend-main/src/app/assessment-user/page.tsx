import Navbar from "@/components/navbar/navbar";
import UserForm from "@/components/assessment-user/userForm";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Assessment — MyHealthPal",
};

export default function UserAssessment() {
  return (
    <div className="flex flex-col h-screen w-full max-w-[80%] m-auto">
      <Navbar />
      <div className="h-full w-full flex flex-col items-center justify-center gap-4">
        <h1 className="text-2xl text-myblue font-semibold">Tell Me About Yourself</h1>
        <UserForm />
      </div>
    </div>
  );
}