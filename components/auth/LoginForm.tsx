"use client";

import { useState } from "react";
import { loginUser } from "@/lib/auth";
import { useRouter } from "next/navigation";

export default function LoginForm() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();

    try {
      await loginUser(email, password);

      alert("Login Successful!");

      router.push("/dashboard");

    } catch (error: any) {
      alert(error.message);
    }
  }

  return (
    <form
      onSubmit={handleLogin}
      className="max-w-md mx-auto bg-white rounded-2xl shadow-xl p-8"
    >
      <h2 className="text-3xl font-bold mb-6 text-center">
        Student Login
      </h2>

      <input
        type="email"
        placeholder="Email Address"
        className="w-full border p-3 rounded-lg mb-4"
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        className="w-full border p-3 rounded-lg mb-6"
        onChange={(e) => setPassword(e.target.value)}
      />

      <button
        className="w-full bg-cyan-500 text-white py-3 rounded-lg"
      >
        Login
      </button>
    </form>
  );
}