import { useEffect, useState } from "react";
import { useAppDispatch } from "../../_store";
import type { LoginI, LoginReqI } from "../../interfaces/login";
import { errorHandler } from "../../services/errorHandler";
import { dummyLogin } from "../../mocks/auth";
import { saveTokenAuth } from "../../_store/auth";

const useLogin = () => {
  const dispatch = useAppDispatch();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleLogin = async (payload: LoginReqI) => {
    try {
      setIsLoading(true);
      const res = await dummyLogin(payload);
      setIsLoading(false);

      if (res.success) {
        dispatch(saveTokenAuth(res));
      } else {
        setErrorMessage(res.message || "Login gagal");
      }
    } catch (error) {
      setIsLoading(false);
      const errorApi = error as { status: number; data: LoginI };
      if (errorApi?.data?.success === false) {
        setErrorMessage((errorApi.data as any)?.message || "Login gagal");
      } else {
        errorHandler(error);
      }
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleLogin({ email, password, rememberMe: false });
  };

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) =>
    setEmail(e.target.value);

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) =>
    setPassword(e.target.value);

  useEffect(() => {
    if (errorMessage.length > 0) setErrorMessage("");
  }, [email, password]);

  return {
    email,
    password,
    handleEmailChange,
    handlePasswordChange,
    handleSubmit,
    errorMessage,
    isLoading,
  };
};

export default useLogin;
