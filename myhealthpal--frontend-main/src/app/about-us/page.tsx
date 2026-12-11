import Navbar from "@/components/navbar/navbar";
import Footer from "@/components/footer/footer";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us — MyHealthPal",
};

const team = [
  { name: "Masa Kagami", role: "5th year Electrical Engineering", school: "McGill University" },
  { name: "Erik Cupsa", role: "4th year Computer Engineering", school: "McGill University" },
  { name: "Wasif Somji", role: "4th year Computer Engineering", school: "McGill University" },
  { name: "Yassine Mimet", role: "4th year Computer Engineering", school: "McGill University" },
];

function getInitials(name: string) {
  return name.split(" ").map((n) => n[0]).join("");
}

export default function AboutUs() {
  return (
    <>
      <div className="flex flex-col min-h-screen w-full max-w-[80%] m-auto">
        <Navbar />
        <div className="flex flex-col items-center gap-16 py-16">

          <div className="text-center flex flex-col gap-4 max-w-[60%]">
            <h1 className="text-3xl font-semibold text-myblue">About myhealthpal</h1>
            <p className="text-sm text-gray-500 font-light leading-relaxed">
              myhealthpal was built by a team of engineering students at McGill University with a simple mission — make healthcare guidance more accessible, personal, and immediate for everyone.
            </p>
          </div>

          <div className="w-full flex flex-col gap-4 text-center max-w-[70%] mx-auto">
            <h2 className="text-lg font-semibold text-gray-700">What We Built</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
              <div className="p-5 rounded-2xl border border-gray-100 bg-white shadow-sm flex flex-col gap-2">
                <p className="text-sm font-semibold text-myblue">AI Medical Doctor</p>
                <p className="text-xs text-gray-500 leading-relaxed">GPT-powered symptom assessment with real-time medicine label scanning via Google Vision.</p>
              </div>
              <div className="p-5 rounded-2xl border border-gray-100 bg-white shadow-sm flex flex-col gap-2">
                <p className="text-sm font-semibold text-myblue">Mental Health Companion</p>
                <p className="text-xs text-gray-500 leading-relaxed">Voice-based therapy chat with 94% accurate sentiment detection and natural speech output.</p>
              </div>
              <div className="p-5 rounded-2xl border border-gray-100 bg-white shadow-sm flex flex-col gap-2">
                <p className="text-sm font-semibold text-myblue">Local Healthcare Finder</p>
                <p className="text-xs text-gray-500 leading-relaxed">Geolocation-based clinic finder with adjustable search radius and direct Maps integration.</p>
              </div>
            </div>
          </div>

          <div className="w-full">
            <h2 className="text-lg font-semibold text-gray-700 mb-6 text-center">The Team</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {team.map((member) => (
                <div
                  key={member.name}
                  className="flex flex-col items-center gap-4 p-6 rounded-2xl border border-gray-100 bg-white shadow-sm"
                >
                  <div className="w-16 h-16 rounded-full bg-myblue flex items-center justify-center text-white font-semibold text-lg">
                    {getInitials(member.name)}
                  </div>
                  <div className="text-center">
                    <p className="font-semibold text-sm text-gray-800">{member.name}</p>
                    <p className="text-xs text-gray-500 mt-1">{member.role}</p>
                    <p className="text-xs text-myblue mt-1">{member.school}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
      <Footer />
    </>
  );
}