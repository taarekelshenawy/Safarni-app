import { KeyRound, Mail, Send } from 'lucide-react';
import LogoImg from "../Logo/Logo";
import forgetpasswordImage from "../../assets/forgetpassword.png";
import { useForgetPassword } from './useforgetpassword';
import * as yup from "yup";
import { useForm, type SubmitHandler } from 'react-hook-form';
import axios from 'axios';
import { toast } from 'react-toastify';
import { yupResolver } from '@hookform/resolvers/yup';
import { Link } from 'react-router-dom';

export default function ForgotPassword() {
  
  const { mutate  , isPending , data , isError , isSuccess , error } = useForgetPassword();
    
    type Inputs = {
    email: string;
    };

    const schema = yup.object({
    email: yup
        .string()
        .required("Email is required")
        .email("Invalid email format"),
    });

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
        reset();
        toast.success("Password reset link sent to your email!");
      },
      onError: (err: Error) => {
        const message = axios.isAxiosError(err)
          ? `${err.response?.data.message}`
          : "Incorrect email Please try again.";
        toast.error(message || "Login failed");
      },
    });
  };

  return (
    <>
      <div className="max-w-[90%] lg:max-w-[80%] mx-auto p-3 ">
        <div className="mb-8 lg:mb-12">
          <LogoImg />
        </div>

        <main className="flex flex-col lg:flex-row justify-between items-center gap-8 lg:gap-12">
          
          <div className="lg:w-[45%] w-full hidden lg:block">
            <div className="bg-gradient-to-br bg-white rounded-3xl p-8 shadow-xl">
              <img 
                src={forgetpasswordImage} 
                alt="Forgot Password Illustration" 
                className="w-full bg-white h-auto object-contain"
              />
            </div>
          </div>

          <div className="lg:w-[50%] w-full relative">
            
            <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10 opacity-30">
              <div className="absolute -top-10 -left-10 w-40 h-40 lg:w-72 lg:h-72 bg-blue-200/50 rounded-full blur-3xl animate-pulse"></div>
              <div className="absolute -bottom-10 -right-10 w-48 h-48 lg:w-96 lg:h-96 bg-blue-300/40 rounded-full blur-3xl animate-pulse" style={{animationDelay: '1s'}}></div>
            </div>

            <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 to-blue-400/20 rounded-3xl blur-xl transform translate-y-2"></div>
            
            <div 
              className="relative bg-white rounded-3xl shadow-2xl p-6 sm:p-8 lg:p-10 backdrop-blur-sm" 
              style={{ animation: 'slideUp 0.6s ease-out' }}
            >
              
              <div className="flex justify-center mb-6">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl blur-lg opacity-50"></div>
                  <div className="relative bg-gradient-to-br from-blue-500 to-blue-600 p-4 lg:p-5 rounded-2xl shadow-lg transform hover:scale-110 transition-transform duration-300">
                    <KeyRound className="w-6 h-6 lg:w-8 lg:h-8 text-white" strokeWidth={2.5} />
                  </div>
                </div>
              </div>

              <h1 
                className="text-2xl sm:text-3xl lg:text-4xl font-bold text-center mb-3 bg-gradient-to-r from-blue-700 to-blue-600 bg-clip-text text-transparent"
                style={{
                  fontFamily: '"Plus Jakarta Sans", sans-serif',
                  animation: 'fadeIn 0.8s ease-out 0.2s backwards'
                }}
              >
                Forgot Password?
              </h1>

              <p 
                className="text-center text-gray-500 mb-8 text-sm sm:text-base"
                style={{
                  fontFamily: '"Inter", sans-serif',
                  animation: 'fadeIn 0.8s ease-out 0.3s backwards'
                }}
              >
                Please enter your email to reset your password
              </p>

              <form 
                onSubmit={handleSubmit(onSubmit)}
                style={{ animation: 'fadeIn 0.8s ease-out 0.4s backwards' }}
              >
                
                <div className="mb-6">
                  <label 
                    htmlFor="email" 
                    className="block text-sm font-semibold text-gray-700 mb-2"
                    style={{fontFamily: '"Inter", sans-serif'}}
                  >
                    Email
                  </label>
                  <div className="relative group">
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-blue-500 rounded-xl opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
                    <div className="relative flex items-center">
                      <Mail className="absolute left-3 lg:left-4 w-5 h-5 text-gray-400 group-hover:text-blue-500 transition-colors duration-300" />
                      <input
                        id="email"
                        type="email"
                        {...register("email")}
                        className="w-full pl-10 lg:pl-12 pr-4 py-3 lg:py-3.5 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-100 outline-none transition-all duration-300 text-gray-700 text-sm lg:text-base"
                        style={{fontFamily: '"Inter", sans-serif'}}
                        placeholder="your.email@example.com"
                        required
                      />

                       {errors.email && (
                        <span className="text-red-500 text-sm font-semibold">
                        {errors.email.message}
                        </span>
                    )}
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isPending}
                  className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-bold py-3 lg:py-4 rounded-xl shadow-lg hover:shadow-xl transform hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 flex items-center justify-center gap-2 relative overflow-hidden group disabled:opacity-70 disabled:cursor-not-allowed"
                  style={{fontFamily: '"Plus Jakarta Sans", sans-serif'}}
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-1000"></div>
                  
                  <span className="relative z-10 text-sm lg:text-base">
                    {isPending ? 'Sending...' : data ? 'Email Sent!' : 'Reset Password'}
                  </span>
                  {!isPending && !data && <Send className="w-4 h-4 lg:w-5 lg:h-5 relative z-10" />}
                  {data && (
                    <svg className="w-4 h-4 lg:w-5 lg:h-5 relative z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  )}
                </button>

                {isError && <div 
                    className="mt-4 p-3 lg:p-4 bg-red-50 border-2 border-red-200 rounded-xl flex items-center gap-3"
                    style={{animation: 'slideDown 0.3s ease-out'}}
                  >
                    <div className="w-7 h-7 lg:w-8 lg:h-8 bg-red-500 rounded-full flex items-center justify-center flex-shrink-0">
                        <svg
                            className="w-4 h-4 lg:w-5 lg:h-5 text-white"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                            >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={3}
                                d="M6 18L18 6M6 6l12 12"
                            />
                        </svg>

                    </div>
                    <p 
                      className="text-red-700 text-xs lg:text-sm font-medium"
                      style={{fontFamily: '"Inter", sans-serif'}}
                    >
                      
                      {error instanceof Error ? error.message : 'An error occurred.'}
                    </p>
                  </div>  }

                    {isSuccess && <div 
                    className="mt-4 p-3 lg:p-4 bg-green-50 border-2 border-green-200 rounded-xl flex items-center gap-3"
                    style={{animation: 'slideDown 0.3s ease-out'}}>

                    <div className="w-7 h-7 lg:w-8 lg:h-8 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                      <svg className="w-4 h-4 lg:w-5 lg:h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <p 
                      className="text-green-700 text-xs lg:text-sm font-medium"
                      style={{fontFamily: '"Inter", sans-serif'}}
                    >
                      Password reset link sent to your email!
                    </p>
                </div>}
              </form>

              <div 
                className="mt-6 lg:mt-8 text-center"
                style={{animation: 'fadeIn 0.8s ease-out 0.5s backwards'}}
              >
                <Link to='/login'
                  className="text-xs lg:text-sm text-gray-600 hover:text-blue-600 font-medium transition-colors duration-300 inline-flex items-center gap-1 group"
                >
                  <svg className="w-3 h-3 lg:w-4 lg:h-4 transform group-hover:-translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                  </svg>
                  Back to Login
                </Link>
              </div>
            </div>
          </div>
        </main>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@600;700;800&family=Inter:wght@400;500;600&display=swap');
        
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes slideDown {
          from {
            opacity: 0;
            max-height: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            max-height: 100px;
            transform: translateY(0);
          }
        }
        
        @keyframes pulse {
          0%, 100% {
            opacity: 0.3;
            transform: scale(1);
          }
          50% {
            opacity: 0.5;
            transform: scale(1.05);
          }
        }
      `}</style>
    </>
  );
}