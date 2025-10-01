"use client"

import { userPath } from "@pages/user/index.page";
import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import { Navigate } from "react-router";
import { useAppSelector } from "../../_store";
import { LoginBG, LoginDots1, LoginDots2 } from "../../assets";
import Button from "../../components/Button";
import useLogin from "./useLogin.hooks";
import { rawatInapPath } from "@pages/rawat-inap/index.page";

export const LoginPath = '/login';
const LoginPage = () => {
  const { email, password, handleEmailChange, handlePasswordChange, handleSubmit, errorMessage, isLoading } = useLogin();
  const { accessToken, user } = useAppSelector(state => state.auth)
  const [showPassword, setShowPassword] = useState(false)
  if (accessToken) return <Navigate to={user?.role === "admin" ? rawatInapPath : userPath} replace />

  return (
    <div className="h-screen w-full flex justify-center bg-gradient-to-br from-[#5E9CD6] to-[#34D399] items-center no-scrollbar overflow-hidden">
      <img src={LoginDots1} alt="login-dots-1" className="absolute left-5 top-5 w-[7.5vw]" />      <div className="flex flex-col my-[20vh]">
        <div className="flex flex-col items-center">
          <h1 className="text-white text-2xl font-extralight">Selamat Datang di</h1>
          <div className="grid grid-cols-1 md:grid-cols-3 items-center gap-4 mx-4 mt-2">
            <div className="hidden md:block w-full h-[1px] bg-white relative"></div>
            <div className="flex justify-center">
              <h1 className="text-white text-xl md:text-3xl font-[700]">Admin Portal Dashboard</h1>
            </div>
            <div className="hidden md:block w-full h-[1px] bg-white relative"></div>
          </div>
        </div>
        <div className="flex justify-between bg-white p-4 mx-4 md:p-8 rounded-3xl shadow-md h-full items-center mt-8 relative z-10">
          <div className="flex flex-col px-4 md:px-10">
            <div className="flex flex-col items-center">
              <h1 className="text-3xl font-bold mb-4">LOGIN</h1>
              <h2 className="text-base font-normal mb-4 text-[#828282]">Silakan masukkan email dan Password Anda</h2>
              {errorMessage.length > 0 ?
                <div className="flex w-full border-2 border-[#CF0606] rounded-lg px-4 py-2 bg-[#FFE4E4] mb-4">
                  <p className="text-sm font-normal text-[#CF0606]">{errorMessage}</p>
                </div>
                : null}
            </div>
            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <label htmlFor="email" className="block text-sm font-medium text-black">
                  Email
                </label>
                <input
                  type="text"
                  id="email"
                  value={email}
                  onChange={handleEmailChange}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2 focus:outline-none caret-amber-400"
                  required
                  placeholder="Masukkan Email"
                  autoComplete="email"
                />
              </div>
              <div className="mb-4">
                <label htmlFor="password" className="block text-sm font-medium text-black">
                  Password
                </label>

                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    id="password"
                    value={password}
                    onChange={handlePasswordChange}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2 pr-10 focus:outline-none caret-amber-400"
                    required
                    autoComplete="current-password"
                    placeholder="Masukkan Password"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(s => !s)}
                    onMouseDown={(e) => e.preventDefault()}
                    className="absolute inset-y-0 right-0 px-3 flex items-center text-gray-500"
                    aria-label={showPassword ? "Sembunyikan password" : "Tampilkan password"}
                    title={showPassword ? "Sembunyikan" : "Tampilkan"}
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              <Button
                title="LOGIN"
                type="submit"
                className="bg-[#5E9CD6] font-semibold"
                disabled={email === "" || password === ""}
                loading={isLoading}
              />
            </form>
          </div>
          <div className="hidden md:flex h-full">
            <img src={LoginBG} alt="login-bg" className="rounded-2xl w-[42.5vw] h-full" />
          </div>
        </div>
        <div className="relative">
          <img src={LoginDots2} alt="login-dots-1" className="absolute -right-12 -bottom-14 w-[7.5vw]" />
        </div>
      </div>
    </div>
  )
}

export default LoginPage
