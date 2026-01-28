import { useMutation } from "@tanstack/react-query";
import { sendLoginData } from "./loginAPI";

type LoginData = {
  email: string;
  password: string;
};

export const useLogin = () => {
  const mutation = useMutation({
    mutationFn: (data: LoginData) => sendLoginData(data),
  });

  return mutation;
};