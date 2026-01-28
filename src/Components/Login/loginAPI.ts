import axios from "axios";
import { LOGIN_API } from "./API";

export const sendLoginData = async (LoginData : unknown) =>{
    return await axios.post(
        LOGIN_API,
        LoginData
    )
}