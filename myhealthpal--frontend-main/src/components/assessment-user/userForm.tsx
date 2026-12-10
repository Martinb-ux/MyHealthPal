import { useState } from "react";
import { useRouter } from "next/navigation";

interface User {
  email: string;
  firstName: string;
  lastName: string;
  age: number;
  gender: string;
}

export default function UserForm() {
  const router = useRouter();
  const [user, setUser] = useState<User>({
    email: "",
    firstName: "",
    lastName: "",
    age: 0,
    gender: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setUser((prev) => ({
      ...prev,
      [name]: name === "age" ? Number(value) : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!e.currentTarget.checkValidity()) {
      e.currentTarget.reportValidity();
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/api/users`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(user),
      });

      if (!response.ok) throw new Error("Failed to create user. Please try again.");

      const data = await response.json();
      router.push(`/assessment-medical?userId=${data.id}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to create user. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const inputClass = "input input-bordered w-full focus:bg-white focus:outline-none";
  const labelClass = "text-xs font-medium text-gray-600 mb-1";

  return (
    <div className="w-full max-w-md bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
      <div className="flex items-center gap-2 mb-6">
        <div className="flex gap-1">
          <div className="w-8 h-1.5 rounded-full bg-myblue" />
          <div className="w-8 h-1.5 rounded-full bg-gray-200" />
        </div>
        <span className="text-xs text-gray-400">Step 1 of 2</span>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div>
          <p className={labelClass}>Email</p>
          <input
            name="email"
            required
            type="email"
            className={inputClass}
            placeholder="john.doe@gmail.com"
            value={user.email}
            onChange={handleChange}
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <p className={labelClass}>First Name</p>
            <input
              name="firstName"
              required
              type="text"
              className={inputClass}
              placeholder="John"
              value={user.firstName}
              onChange={handleChange}
            />
          </div>
          <div>
            <p className={labelClass}>Last Name</p>
            <input
              name="lastName"
              required
              type="text"
              className={inputClass}
              placeholder="Doe"
              value={user.lastName}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <p className={labelClass}>Age</p>
            <input
              name="age"
              required
              type="number"
              className={inputClass}
              placeholder="27"
              value={user.age === 0 ? "" : user.age}
              onChange={handleChange}
            />
          </div>
          <div>
            <p className={labelClass}>Gender</p>
            <select
              name="gender"
              className="select select-bordered w-full focus:bg-white focus:outline-none"
              value={user.gender}
              onChange={handleChange}
              required
            >
              <option value="" disabled>Select</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
          </div>
        </div>

        {error && (
          <div className="flex items-center gap-2 bg-red-50 border border-red-200 text-red-600 text-xs rounded-lg px-4 py-3">
            <svg xmlns="http://www.w3.org/2000/svg" height="16px" viewBox="0 -960 960 960" width="16px" fill="currentColor"><path d="M480-280q17 0 28.5-11.5T520-320q0-17-11.5-28.5T480-360q-17 0-28.5 11.5T440-320q0 17 11.5 28.5T480-280Zm-40-160h80v-240h-80v240Zm40 360q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Z"/></svg>
            {error}
          </div>
        )}

        <button
          type="submit"
          className="btn bg-myblue hover:bg-blue-700 border-none rounded-full text-white w-full mt-2"
          disabled={loading}
        >
          {loading ? <span className="loading loading-spinner loading-sm" /> : "Continue →"}
        </button>
      </form>
    </div>
  );
}