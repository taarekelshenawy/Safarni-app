import LogoImg from "../Logo/Logo";
import Signup_img from '../../assets/signin.png';

import { useForm} from "react-hook-form";
import type { SubmitHandler } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup"
import * as yup from "yup";
import { Signup } from "../../../Store/AuthSlice";
import { useAppDispatch, useAppSelector } from "../../../Store/hooks";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import LoadingScreen from "../Loading Screen/LoadingScreen";


type Inputs = {
  name: string
  email:string,
  password:string,
  password_confirmation:string
}

const schema = yup.object({
  name: yup
    .string()
    .required("Name is required")
    .min(3, "Name must be at least 3 characters"),

  email: yup
    .string()
    .required("Email is required")
    .email("Invalid email format"),

  password: yup
    .string()
    .required("Password is required")
    .min(6, "Password must be at least 6 characters"),

  password_confirmation: yup
    .string()
    .required("Password confirmation is required")
    .oneOf([yup.ref("password")], "Passwords must match"),
});

export default function Register() {
  const dispatch=useAppDispatch();
  const {error , isLoading}=useAppSelector((state)=>state.Auth)
  const navigate=useNavigate();
     const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  })
  const onSubmit: SubmitHandler<Inputs> = async (data) =>{
    const result = await dispatch(Signup(data));
    if(Signup.fulfilled.match(result)){
      navigate('/login')
    }else{
      toast(error || 'Registration failed. Please try again.')
    }
    reset()
    
  } 

  if (isLoading) {
    return (
      <>
        <LoadingScreen />
      </>
    );
  }

  
  return (
    <div className="max-w-[80%] mx-auto p-3">
        <div>
            <LogoImg/>
        </div>
        <main className='flex justify-between items-center h-screen'>
              <div className='lg:w-[40%] w-full lg:block hidden bg-gray-100 rounded-3xl'>
                <img src={Signup_img} alt='Signup-img'></img>
              </div>

              <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="flex flex-col gap-3 lg:w-[40%] w-full bg-white p-6 rounded-2xl shadow-md"
                  >
                    <h2 className="text-2xl font-bold text-center mb-4 text-blue-900">
                      Create Account
                    </h2>

                    <label htmlFor="name">Name</label>
                    <input
                      id="name"
                      className="border h-9 w-full px-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                      {...register("name")}
                      placeholder="Enter your name"
                    />
                    {errors.name && (
                      <span className="text-red-500 text-sm font-semibold">
                        {errors.name.message}
                      </span>
                    )}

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

                    {/* شروط الباسورد – UI فقط */}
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

                    <label htmlFor="confirm-password">Confirm Password</label>
                    <input
                      type="password"
                      id="confirm-password"
                      className="border h-9 px-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                      {...register("password_confirmation")}
                      placeholder="Confirm password"
                    />

                    {/* تطابق الباسورد – شكل فقط */}
                    <span className="text-sm text-gray-500 mt-1">
                      Password must match the one above
                    </span>

                    {errors.password_confirmation && (
                      <span className="text-red-500 text-sm font-semibold">
                        {errors.password_confirmation.message}
                      </span>
                    )}

                    <button
                      type="submit"
                      className="w-full h-12 mt-3 rounded-xl font-bold bg-blue-900 text-white transition-all duration-200 hover:bg-blue-700"
                    >
                      Sign Up
                    </button>

                    <div className="text-center mt-4 text-sm">
                      <span className="text-gray-600">Already have an account? </span>
                      <Link
                        to="/login"
                        className="text-blue-700 font-semibold hover:underline"
                      >
                        Login
                      </Link>
                    </div>
              </form>


        </main>
    </div>
  )
}
