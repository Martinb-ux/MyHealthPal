import Link from "next/link";

const tips = [
  { emoji: "💧", tip: "Drink at least 8 glasses of water daily to stay hydrated." },
  { emoji: "🛌", tip: "Aim for 7–9 hours of sleep each night for optimal recovery." },
  { emoji: "🚶", tip: "30 minutes of walking a day reduces risk of heart disease." },
  { emoji: "🥦", tip: "Fill half your plate with vegetables and fruits at every meal." },
];

const features = [
  {
    title: "Symptom Assessment",
    description: "Answer a few questions and get a personalized health overview powered by AI.",
    href: "/assessment-user",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" height="28px" viewBox="0 -960 960 960" width="28px" fill="#2260FF">
        <path d="M480-80q-139-35-229.5-159.5T160-516v-244l320-120 320 120v244q0 152-90.5 276.5T480-80Zm0-84q104-33 172-132t68-220v-189l-240-90-240 90v189q0 121 68 220t172 132Zm0-316Z"/>
      </svg>
    ),
  },
  {
    title: "Pal-Chat",
    description: "Talk to your AI mental health companion anytime — private, supportive, and always available.",
    href: "/therapist",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" height="28px" viewBox="0 -960 960 960" width="28px" fill="#2260FF">
        <path d="M240-400h480v-80H240v80Zm0-120h480v-80H240v80Zm0-120h480v-80H240v80ZM880-80 720-240H160q-33 0-56.5-23.5T80-320v-480q0-33 23.5-56.5T160-880h640q33 0 56.5 23.5T880-800v720ZM160-320h594l46 45v-525H160v480Zm0 0v-480 480Z"/>
      </svg>
    ),
  },
  {
    title: "Local Healthcare",
    description: "Find nearby clinics, hospitals, and emergency hotlines in your area instantly.",
    href: "/local-healthcare",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" height="28px" viewBox="0 -960 960 960" width="28px" fill="#2260FF">
        <path d="M160-80q-33 0-56.5-23.5T80-160v-480q0-33 23.5-56.5T160-720h160v-80q0-33 23.5-56.5T400-880h160q33 0 56.5 23.5T640-800v80h160q33 0 56.5 23.5T880-640v480q0 33-23.5 56.5T800-80H160Zm0-80h640v-480H160v480Zm240-560h160v-80H400v80ZM160-160v-480 480Zm280-200v120h80v-120h120v-80H520v-120h-80v120H320v80h120Z"/>
      </svg>
    ),
  },
];

export default function Landing() {
  return (
    <div className="text-black h-full flex flex-col items-center justify-center gap-12 py-8">
      <div className="flex flex-col items-center gap-4 text-center">
        <svg width="80" height="80" viewBox="0 0 138 138" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="45.6462" width="47.7692" height="138" rx="23.8846" fill="#2260FF"/>
          <rect x="138" y="45.646" width="46.7077" height="138" rx="23.3538" transform="rotate(90 138 45.646)" fill="#2260FF"/>
          <path d="M42.9181 44.5075C55.2097 46.2592 63.1825 55.2229 68.7944 64.8629C71.9003 70.2893 74.5195 76.0707 78.5892 80.6973C81.6097 84.1502 85.148 87.0488 89.0328 89.6178C91.6262 91.3179 94.3727 92.8293 97.8147 93.3185C95.9333 93.5923 94.1005 93.498 92.3884 93.1788C87.2918 92.1286 82.9262 89.8425 78.9413 87.0848C74.9767 84.3141 71.7416 80.5667 69.2289 76.3863C66.7729 72.3308 64.705 67.9266 62.2968 63.9109C57.4839 55.8576 51.6425 48.7319 42.9181 44.5075Z" fill="white"/>
          <path d="M72.1007 64.2936C72.1007 64.2936 57.5208 51.4635 64.3092 34.244C69.9049 20.05 77.8759 17.3227 77.4767 6.03955C83.2516 11.1407 93.7348 24.4133 88.8917 40.1236C84.1538 55.494 72.1007 64.2936 72.1007 64.2936Z" fill="white"/>
          <path d="M77.4767 6.03955C84.4748 14.5774 84.5776 24.9928 81.1327 35.3419C78.0663 45.0675 72.6403 53.6101 71.3816 63.78C71.2313 62.8979 70.9368 61.7371 70.9166 60.8277C70.8438 59.2473 70.9651 57.6109 71.1891 56.0371C72.2868 48.5499 75.6089 41.3907 77.8702 34.3436C81.2834 24.1618 81.6617 15.8135 77.4767 6.03955Z" fill="#2260FF"/>
          <path d="M67.5926 75.83C67.5926 75.83 52.8262 52.7869 36.0797 60.1279C22.2757 66.1791 20.0559 71.3004 5.55921 67.7444C10.8083 73.2352 22.5404 85.5249 40.3063 83.6619C56.1307 82.0018 67.5926 75.83 67.5926 75.83Z" fill="white"/>
          <path d="M5.33315 67.9561C12.8334 72.1433 21.6984 72.9605 29.8826 70.9978C31.3204 70.7259 33.0762 70.1172 34.483 69.7138C45.3926 65.8694 59.2082 67.3543 67.5815 75.8445C58.103 71.3193 46.8381 70.7079 36.9385 73.8898C36.4603 74.0397 35.4812 74.3265 34.9965 74.4617C34.6166 74.5684 32.7638 75.0946 32.4227 75.1801C31.2162 75.3949 29.9303 75.6637 28.7175 75.8218C27.9843 75.8589 26.2086 76.0519 25.4914 76.0536C24.9568 76.0415 23.8659 76.0209 23.3299 76.0075C16.6958 75.6861 9.69593 73.1049 5.33315 67.9561Z" fill="#2260FF"/>
        </svg>
        <h1 className="font-semibold text-myblue text-4xl">myhealthpal</h1>
        <p className="font-light text-sm max-w-[55%] text-gray-500">
          Your trusted virtual health assistant — personalized symptom assessments, mental health support, and local healthcare services, all in one place.
        </p>
        <div className="flex gap-3 mt-2">
          <Link
            href="/assessment-user"
            className="btn rounded-full bg-myblue hover:bg-blue-700 text-white text-sm font-medium px-6 py-2 border-none"
          >
            Start Assessment
          </Link>
          <Link
            href="/therapist"
            className="btn rounded-full bg-mylightblue hover:bg-gray-200 text-myblue text-sm font-medium px-6 py-2 border-none"
          >
            Start Pal-Chat
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full max-w-[85%]">
        {features.map((feature) => (
          <Link
            key={feature.title}
            href={feature.href}
            className="flex flex-col gap-3 p-6 rounded-2xl border border-gray-100 bg-white shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="bg-blue-50 w-12 h-12 rounded-xl flex items-center justify-center">
              {feature.icon}
            </div>
            <h3 className="font-semibold text-sm text-gray-800">{feature.title}</h3>
            <p className="text-xs text-gray-500 font-light leading-relaxed">{feature.description}</p>
          </Link>
        ))}
      </div>

      <div className="w-full max-w-[85%] flex flex-col gap-3">
        <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-widest">Daily Health Tips</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {tips.map((item) => (
            <div key={item.tip} className="flex items-start gap-3 p-4 rounded-2xl bg-mygray border border-gray-100">
              <span className="text-2xl">{item.emoji}</span>
              <p className="text-xs text-gray-500 leading-relaxed">{item.tip}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}