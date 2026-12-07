import Navbar from "@/components/navbar/navbar";
import Footer from "@/components/footer/footer";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "myhealthpal - about us",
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