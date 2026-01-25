
import image from "../../assets/login.png";
import { useState, useRef ,useEffect} from "react";
import { useAppDispatch } from "../../../Store/hooks";

import { useNavigate } from "react-router-dom";

import { useAppSelector } from "../../../Store/hooks";
import { confirmOTP} from "../../../Store/AuthSlice";
import { toast } from "react-toastify";


export default function OTP() {
   const email = useAppSelector((state) => state.Auth.email);
    const navigate = useNavigate();
    const dispatch = useAppDispatch()
   


    const [otp, setOtp] = useState<string[]>(["", "", "", ""]);
    const inputsRef = useRef<(HTMLInputElement | null)[]>([]);
    const [errorMsg, setErrorMsg] = useState<string>("");
    const [timer, setTimer] = useState(30);

    // countdown
    useEffect(() => {
        if (timer === 0) return;
        const interval = setInterval(() => setTimer((t) => t - 1), 1000);
        return () => clearInterval(interval);
    }, [timer]);

    // handle typing
    const handleChange = (value: string, index: number) => {
        if (/^[0-9]$/.test(value)) {
            const newOtp = [...otp];
            newOtp[index] = value;
            setOtp(newOtp);

            // focus next
            if (index < 3) {
                inputsRef.current[index + 1]?.focus();
            }
        } else if (value === "") {
            // delete digit
            const newOtp = [...otp];
            newOtp[index] = "";
            setOtp(newOtp);
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, index: number) => {
        if (e.key === "Backspace" && !otp[index] && index > 0) {
            inputsRef.current[index - 1]?.focus();
        }
    };

    // verify OTP
    const verifyOTP = async () => {
        const code = otp.join("");
        

        if (code.length < 4) {
            setErrorMsg("Enter full OTP");
            return;
        }
        const data ={
            email:email,
            otp:"1234"
        }
       const result = await dispatch(confirmOTP(data));
       if(confirmOTP.fulfilled.match(result)){
        toast('success')
        navigate('/home')
       }

      
    };

   

    return (
        <div className="lg:flex-row lg:justify-between flex flex-col gap-10 h-screen items-center p-9">
            <div className=" bg-[#F4F4F4] h-120 w-152 flex justify-center items-center rounded-4xl">
                <img src={image} alt="" />
            </div>

            <div className="sm:w-1/2">
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-medium text-gray-900 mb-4">Verify Code</h1>
                    <p className="text-gray-500 text-[21px]">Please enter the code we sent to</p>
                    <p className="text-gray-900 text-lg mb-4">{email}</p>
                </div>

                <div className="text-2xl font-semibold mb-6 text-gray-800 text-center">
                    00:{timer < 10 ? `0${timer}` : timer}
                </div>

                <div className="flex gap-4 mb-4 justify-center">
                    {otp.map((digit, index) => (
                        <input
                            key={index}
                            ref={(el: HTMLInputElement | null) => {
                                inputsRef.current[index] = el;
                            }} type="text"
                            maxLength={1}
                            value={digit}
                            onChange={(e) => handleChange(e.target.value, index)}
                            onKeyDown={(e) => handleKeyDown(e, index)}
                            className="w-16 h-16 rounded-xl bg-white text-black text-3xl font-semibold text-center outline-none border-2 border-blue-300 focus:border-blue-500"
                        />
                    ))}
                </div>

                {errorMsg && (
                    <p className="text-center text-red-500 font-semibold mb-2">{errorMsg}</p>
                )}

                <p className="text-gray-900 text-center">
                    Didn't receive code?
                    <button
                       
                        disabled={timer !== 0}
                        className={`ml-1 font-semibold ${timer === 0 ? "text-blue-600" : "text-gray-400"
                            }`}
                    >
                        Send again
                    </button>
                </p>

                <button
                    onClick={verifyOTP}
                    className="bg-blue-700 text-white w-full py-4 rounded-2xl text-xl font-semibold mt-4 cursor-pointer"
                >
                    Verify
                </button>
            </div>
        </div>
    );
}
