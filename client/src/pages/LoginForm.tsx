import { ChangeEvent, FormEvent, useState } from "react";
import axios from "axios";
import api from "../utils/api";
import { ApiResponse, User } from "../types/api.types";

interface AuthFormData {
  name: string;
  email: string;
  password: string;
}

type AuthMode = "login" | "register";

const LoginForm = () => {
  const [state, setState] = useState<AuthMode>("login");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const [formData, setFormData] = useState<AuthFormData>({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrorMessage("");
    setSuccessMessage("");
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage("");
    setSuccessMessage("");

    try {
      const endpoint = state === "login" ? "/auth/login" : "/auth/register";
      const payload =
        state === "login"
          ? { email: formData.email, password: formData.password }
          : formData;

      const response = await api.post<ApiResponse<User>>(endpoint, payload);
      setSuccessMessage(response.data.message);
      setFormData({
        name: "",
        email: "",
        password: "",
      });
    } catch (error) {
      if (axios.isAxiosError<ApiResponse<never>>(error)) {
        setErrorMessage(
          error.response?.data?.message || "Unable to complete the request.",
        );
      } else {
        setErrorMessage("An unexpected error occurred.");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const switchMode = () => {
    setState((prev) => (prev === "login" ? "register" : "login"));
    setErrorMessage("");
    setSuccessMessage("");
  };

  return (
    <main className="relative flex h-screen w-full items-center justify-center overflow-hidden bg-[#090909]">
      <form
        onSubmit={handleSubmit}
        className="relative z-10 w-full sm:w-87.5 text-center bg-zinc-950/95 border border-zinc-800 rounded-2xl px-8 shadow-2xl shadow-black"
      >
        <h1 className="text-white text-3xl mt-10 font-medium">
          {state === "login" ? "Login" : "Sign up"}
        </h1>

        <p className="text-gray-400 text-sm mt-2">
          {state === "login"
            ? "Please sign in to continue"
            : "Create your account to continue"}
        </p>

        {state !== "login" && (
          <div className="flex items-center mt-6 w-full bg-zinc-900/80 ring-1 ring-zinc-700/80 focus-within:ring-zinc-400 h-12 rounded-full overflow-hidden pl-6 gap-2 transition-all">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              className="text-white/60"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {" "}
              <circle cx="12" cy="8" r="5" />{" "}
              <path d="M20 21a8 8 0 0 0-16 0" />{" "}
            </svg>
            <input
              type="text"
              name="name"
              placeholder="Name"
              className="w-full bg-transparent text-white placeholder-white/60 border-none outline-none "
              value={formData.name}
              onChange={handleChange}
              autoComplete="name"
              required
            />
          </div>
        )}

        <div className="flex items-center w-full mt-4 bg-zinc-900/80 ring-1 ring-zinc-700/80 focus-within:ring-zinc-400 h-12 rounded-full overflow-hidden pl-6 gap-2 transition-all">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            className="text-white/75"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {" "}
            <path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" />{" "}
            <rect x="2" y="4" width="20" height="16" rx="2" />{" "}
          </svg>
          <input
            type="email"
            name="email"
            placeholder="Email id"
            className="w-full bg-transparent text-white placeholder-white/60 border-none outline-none "
            value={formData.email}
            onChange={handleChange}
            autoComplete="email"
            required
          />
        </div>

        <div className="flex items-center mt-4 w-full bg-zinc-900/80 ring-1 ring-zinc-700/80 focus-within:ring-zinc-400 h-12 rounded-full overflow-hidden pl-6 gap-2 transition-all">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            className="text-white/75"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {" "}
            <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />{" "}
            <path d="M7 11V7a5 5 0 0 1 10 0v4" />{" "}
          </svg>
          <input
            type="password"
            name="password"
            placeholder="Password"
            className="w-full bg-transparent text-white placeholder-white/60 border-none outline-none"
            value={formData.password}
            onChange={handleChange}
            autoComplete={
              state === "login" ? "current-password" : "new-password"
            }
            minLength={8}
            maxLength={72}
            required
          />
        </div>

        {errorMessage && (
          <p role="alert" className="mt-4 text-sm text-red-400">
            {errorMessage}
          </p>
        )}

        {successMessage && (
          <p role="status" className="mt-4 text-sm text-emerald-400">
            {successMessage}
          </p>
        )}

        <div className="mt-4 text-left">
          <button
            type="button"
            className="text-sm text-zinc-300 hover:text-white hover:underline"
          >
            Forgot password?
          </button>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="mt-2 w-full h-11 rounded-full text-black bg-white hover:bg-zinc-200 transition disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting
            ? "Please wait..."
            : state === "login"
              ? "Login"
              : "Sign up"}
        </button>

        <p className="text-gray-400 text-sm mt-3 mb-11">
          {state === "login"
            ? "Don't have an account?"
            : "Already have an account?"}
          <button
            type="button"
            onClick={switchMode}
            className="ml-1 text-zinc-200 hover:text-white hover:underline"
          >
            click here
          </button>
        </p>
      </form>
      {/* Soft Backdrop */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute left-1/2 top-12 h-115 w-245 -translate-x-1/2 rounded-full bg-linear-to-tr from-zinc-700/25 to-transparent blur-3xl" />
        <div className="absolute right-12 bottom-10 h-55 w-105 rounded-full bg-linear-to-bl from-zinc-600/20 to-transparent blur-2xl" />
      </div>
    </main>
  );
};

export default LoginForm;
