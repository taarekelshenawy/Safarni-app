import LogoImg from "../Logo/Logo";
import loginImage from "../../assets/login.png";

import { useForm } from "react-hook-form";
import type { SubmitHandler } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useLogin } from "./useLogin";
import axios from "axios";
import LoadingScreen from "../Loading Screen/LoadingScreen";

type Inputs = {
  email: string;
  password: string;
};

const schema = yup.object({
  email: yup
    .string()
    .required("Email is required")
    .email("Invalid email format"),

  password: yup
    .string()
    .required("Password is required")
    .min(6, "Password must be at least 6 characters"),
});

export default function Login() {
  const { mutate, isPending } = useLogin();

  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<Inputs>({
    resolver: yupResolver(schema),
  });
  const onSubmit: SubmitHandler<Inputs> = (formData) => {
    mutate(formData, {
      onSuccess: () => {
        navigate("/otp");
        reset();
      },
      onError: (err: Error) => {
        const status = axios.isAxiosError(err)
          ? err.response?.status
          : undefined;

        if (status === 403) {
          navigate("/otp");
          return;
        }

        const message = axios.isAxiosError(err)
          ? `${err.response?.data.message} (CHECK YOUR EMAIL AND PASSWORD)`
          : "Incorrect email or password. Please try again.";
        toast.error(message || "Login failed");
      },
    });
  };

  if (isPending) {
    return (
      <>
        <LoadingScreen />
      </>
    );
  }

  return (
    <div className="max-w-[80%] mx-auto p-3">
      <div>
        <LogoImg />
      </div>
      <main className="flex justify-between items-center mt-16">
        <div className="lg:w-[40%] w-full lg:block hidden bg-gray-100 rounded-3xl">
          <img src={loginImage} alt="login-img"></img>
        </div>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="flex flex-col gap-3 lg:w-[40%] w-full bg-white p-6 rounded-2xl shadow-md"
        >
          <h2 className="text-2xl font-bold text-center mb-4 text-blue-900">
            Login
          </h2>

          <label htmlFor="email">Email</label>
          <input
            id="email"
            className="border h-9 px-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Enter your email"
            {...register("email")}
          />
          {errors.email && (
            <span className="text-red-500 text-sm font-semibold">
              {errors.email.message}
            </span>
          )}

          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            className="border h-9 px-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            {...register("password")}
            placeholder="Enter your password"
          />

          <div className="text-right mt-1">
            <Link
              to="/forget-password"
              className="text-sm text-blue-700 font-semibold hover:underline"
            >
              Forgot Password?
            </Link>
          </div>

          <ul className="text-sm mt-1 space-y-1">
            <li className="flex items-center gap-2 text-gray-600">
              <span className="w-2 h-2 rounded-full bg-gray-400"></span>
              Must be at least 8 characters
            </li>
            <li className="flex items-center gap-2 text-gray-600">
              <span className="w-2 h-2 rounded-full bg-gray-400"></span>
              Must contain one special character
            </li>
          </ul>

          {errors.password && (
            <span className="text-red-500 text-sm font-semibold">
              {errors.password.message}
            </span>
          )}

          <button
            type="submit"
            className="w-full h-12 mt-3 rounded-xl font-bold bg-blue-900 text-white transition-all duration-200 hover:bg-blue-700"
          >
            Login
          </button>

          <div className="text-center mt-4 text-sm">
            <span className="text-gray-600">Already have an account? </span>
            <Link
              to="/Register"
              className="text-blue-700 font-semibold hover:underline"
            >
              Register
            </Link>
          </div>
        </form>
      </main>
    </div>
  );
}
