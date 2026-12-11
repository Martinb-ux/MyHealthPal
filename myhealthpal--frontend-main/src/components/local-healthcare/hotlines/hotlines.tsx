const hotlines = [
    {
        name: "Emergency Services",
        number: "999",
        description: "For immediate police, fire, or ambulance assistance.",
    },
    {
        name: "Mental Health Helpline",
        number: "15555",
        description: "Free 24/7 mental health support and crisis intervention.",
    },
    {
        name: "Poison Control",
        number: "03-2615-9833",
        description: "National Poison Centre — for poison-related emergencies.",
    },
];

export default function Hotlines() {
    return (
        <div className="flex flex-col gap-5">
            <h1 className="text-3xl font-semibold text-myblue">Important Hotlines</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {hotlines.map((hotline) => (
                    <a
                        key={hotline.number}
                        href={`tel:${hotline.number}`}
                        className="card bg-mylightblue shadow-sm hover:shadow-md transition-shadow"
                    >
                        <div className="card-body gap-3">
                            <div className="flex items-center gap-3">
                                <div className="w-9 h-9 rounded-full bg-myblue flex items-center justify-center shrink-0">
                                    <svg xmlns="http://www.w3.org/2000/svg" height="18px" viewBox="0 -960 960 960" width="18px" fill="white"><path d="M798-120q-125 0-247-54.5T329-329Q229-429 174.5-551T120-798q0-18 12-30t30-12h162q14 0 25 9.5t13 22.5l26 140q2 16-1 27t-11 19l-97 98q20 37 47.5 71.5T387-386q31 31 65 57.5t72 48.5l94-94q9-9 23.5-13.5T670-390l138 28q14 3 23 13.5t9 24.5v162q0 18-12 30t-30 12Z"/></svg>
                                </div>
                                <h2 className="card-title text-myblue text-base">{hotline.name}</h2>
                            </div>
                            <p className="text-sm font-semibold text-gray-700">{hotline.number}</p>
                            <p className="text-xs text-gray-500">{hotline.description}</p>
                        </div>
                    </a>
                ))}
            </div>
        </div>
    );
}