import axios from "axios";
import { FORGET_PASSWORD_API } from "./API";

export const sendForgetPasswordData = async (ForgetPasswordData : unknown) =>{
    return await axios.post(
        FORGET_PASSWORD_API,
        ForgetPasswordData
    )
}