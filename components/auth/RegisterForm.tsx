"use client";

import { useState } from "react";
import { registerUser } from "@/lib/auth";
import { useRouter } from "next/navigation";

export default function RegisterForm() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleRegister(e: React.FormEvent) {
    e.preventDefault();

    try {
      await registerUser(name, email, password);

      alert("Registration Successful!");

      router.push("/dashboard");

    } catch (error: any) {
      alert(error.message);
    }
  }

  return (
    <form
      onSubmit={handleRegister}
      className="max-w-md mx-auto bg-white rounded-2xl shadow-xl p-8"
    >
      <h2 className="text-3xl font-bold mb-6 text-center">
        Student Registration
      </h2>

      <input
        type="text"
        placeholder="Full Name"
        className="w-full border p-3 rounded-lg mb-4"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="email"
        placeholder="Email Address"
        className="w-full border p-3 rounded-lg mb-4"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        className="w-full border p-3 rounded-lg mb-6"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button
        type="submit"
        className="w-full bg-cyan-500 hover:bg-cyan-600 text-white py-3 rounded-lg font-semibold transition"
      >
        Create Account
      </button>
    </form>
  );
}