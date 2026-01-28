import { useMutation } from "@tanstack/react-query";
import { sendForgetPasswordData } from "./ForgetPasswordAPI";

type ForgetPasswordData = {
  email: string;
};

export const useForgetPassword = () => {
  
  const mutation = useMutation({
    mutationFn: (data: ForgetPasswordData) => sendForgetPasswordData(data),
  });

  return mutation;
};
