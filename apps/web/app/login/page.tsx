"use client";

import { useState, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  Coffee,
  ArrowRight,
  Loader2,
  Key,
  Eye,
  EyeOff,
} from "lucide-react";

import { Button } from "@repo/ui/button";
import { useAuthStore } from "../../src/store/useAuthStore";
import { OtpTimer } from "../../components/auth/OtpTimer";
import { AuthApi } from "./api";
import { Navbar } from "../../components/layout/header/Navbar";

// ==========================================
// LOGIN CONTENT
// ==========================================

function LoginContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectUrl = searchParams.get("redirect") || "/";

  const login = useAuthStore((state) => state.login);

  // UI States
  const [step, setStep] = useState<"phone" | "otp">("phone");
  const [loginMethod, setLoginMethod] = useState<"otp" | "password">("otp");
  const [authMode, setAuthMode] = useState<"login" | "register">("login");
  const [showPassword, setShowPassword] = useState(false);

  // Form Data States
  const [phoneNumber, setPhoneNumber] = useState("");
  const [password, setPassword] = useState("");
  const [otpCode, setOtpCode] = useState("");

  // Status States
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [isUserExists, setIsUserExists] = useState<boolean>(false);

  const isValidIranianPhoneNumber = (phone: string) =>
    /^09\d{9}$/.test(phone);

  // ==========================================
  // PHONE / OTP LOGIN
  // ==========================================

  const handlePhoneSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!isValidIranianPhoneNumber(phoneNumber)) {
      setError("لطفاً یک شماره موبایل معتبر وارد کنید.");
      return;
    }

    setIsLoading(true);

    try {
      await AuthApi.requestLoginOtp(phoneNumber);

      setIsUserExists(true);
      setAuthMode("login");
      setStep("otp");
    } catch (loginError) {
      try {
        await AuthApi.requestRegisterOtp(phoneNumber);

        setIsUserExists(false);
        setAuthMode("register");
        setStep("otp");
      } catch (regError) {
        setError("خطا در برقراری ارتباط با سرور. لطفاً مجدداً تلاش کنید.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  // ==========================================
  // PASSWORD LOGIN
  // ==========================================

  const handlePasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!isValidIranianPhoneNumber(phoneNumber)) {
      setError("لطفاً یک شماره موبایل معتبر وارد کنید.");
      return;
    }

    if (!password.trim()) {
      setError("لطفاً رمز عبور را وارد کنید.");
      return;
    }

    setIsLoading(true);

    try {
      await AuthApi.loginWithPassword(phoneNumber, password.trim());

      login(phoneNumber);
      router.push(redirectUrl);
    } catch (err: any) {
      setError(err.message || "شماره موبایل یا رمز عبور اشتباه است.");
    } finally {
      setIsLoading(false);
    }
  };

  // ==========================================
  // OTP VERIFICATION
  // ==========================================

  const handleOtpSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (otpCode.length !== 6) {
      setError("کد تایید باید ۶ رقم باشد.");
      return;
    }

    setIsLoading(true);

    try {
      if (authMode === "login") {
        await AuthApi.verifyLoginOtp(phoneNumber, otpCode);
      } else {
        await AuthApi.verifyRegisterOtp(phoneNumber, otpCode);
      }

      login(phoneNumber);
      router.push(redirectUrl);
    } catch (err: any) {
      setError(err.message || "خطایی رخ داده است.");
    } finally {
      setIsLoading(false);
    }
  };

  // ==========================================
  // RESEND OTP
  // ==========================================

  const handleResendCode = async () => {
    setIsLoading(true);
    setError("");

    try {
      if (authMode === "login") {
        await AuthApi.requestLoginOtp(phoneNumber);
      } else {
        await AuthApi.requestRegisterOtp(phoneNumber);
      }
    } catch (err) {
      setError("خطا در ارسال مجدد کد.");
    } finally {
      setIsLoading(false);
    }
  };

  // ==========================================
  // UI
  // ==========================================

  return (
    <>
      <Navbar />

      <div className="flex min-h-[80vh] items-center justify-center px-4 py-12 transition-colors">
        <div className="relative w-full max-w-md overflow-hidden rounded-3xl border border-[#4A3022]/20 bg-white p-8 shadow-[0_10px_40px_rgba(0,0,0,0.08)] transition-colors dark:border-[#3c2317] dark:bg-[#1A110F] dark:shadow-[0_15px_50px_rgba(0,0,0,0.4)]">
          <div className="absolute top-0 right-0 left-0 h-2 bg-[#D4A373] transition-colors dark:bg-[#6A422D]" />

          {/* Header */}
          <div className="mb-6 flex flex-col items-center justify-center">
            <Link
              href="/"
              className="mb-4 flex h-16 w-16 items-center justify-center rounded-full text-[#D4A373] transition-transform hover:scale-105 dark:text-[#C68E58]"
            >
              <Coffee className="h-10 w-10" />
            </Link>

            <h1 className="mb-2 text-2xl font-black text-[#2C1E16] transition-colors dark:text-white">
              نئو کافه
            </h1>

            <p className="text-center text-sm font-medium text-[#8C7A6B] transition-colors dark:text-[#A1A1A1]">
              {step === "phone"
                ? "ورود به حساب کاربری"
                : "کد تایید را وارد کنید"}
            </p>
          </div>

          {/* Error */}
          {error && (
            <div className="mb-6 animate-in rounded-xl bg-red-50 p-3 text-center text-xs font-bold text-red-600 transition-colors fade-in dark:bg-red-900/20 dark:text-red-400">
              {error}
            </div>
          )}

          {/* ========================================== */}
          {/* PHONE STEP */}
          {/* ========================================== */}

          {step === "phone" && (
            <div className="animate-in duration-300 fade-in slide-in-from-right-4">
              {/* Login Method */}
              <div className="mb-6 flex rounded-xl border border-gray-200 bg-gray-100 p-1 dark:border-[#3c2317] dark:bg-[#1A1412]">
                <button
                  type="button"
                  onClick={() => {
                    setLoginMethod("otp");
                    setError("");
                  }}
                  className={`flex-1 rounded-lg py-2.5 text-sm font-bold transition-all ${
                    loginMethod === "otp"
                      ? "bg-white text-[#C68E58] shadow-sm dark:bg-[#2C1E16]"
                      : "text-gray-500 hover:text-gray-700 dark:text-[#6A5A4F] dark:hover:text-[#A1A1A1]"
                  }`}
                >
                  ورود با پیامک
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setLoginMethod("password");
                    setError("");
                  }}
                  className={`flex-1 rounded-lg py-2.5 text-sm font-bold transition-all ${
                    loginMethod === "password"
                      ? "bg-white text-[#C68E58] shadow-sm dark:bg-[#2C1E16]"
                      : "text-gray-500 hover:text-gray-700 dark:text-[#6A5A4F] dark:hover:text-[#A1A1A1]"
                  }`}
                >
                  ورود با رمز عبور
                </button>
              </div>

              {/* Phone / Password Form */}
              <form
                onSubmit={
                  loginMethod === "otp"
                    ? handlePhoneSubmit
                    : handlePasswordSubmit
                }
                className="space-y-5"
              >
                {/* Phone Number */}
                <div className="space-y-2 text-right">
                  <input
                    id="phone"
                    type="tel"
                    dir="ltr"
                    placeholder="شماره موبایل"
                    maxLength={11}
                    value={phoneNumber}
                    onChange={(e) =>
                      setPhoneNumber(e.target.value.replace(/\D/g, ""))
                    }
                    className="h-14 w-full rounded-2xl border border-gray-100 bg-gray-50 px-4 text-center text-lg font-bold text-gray-900 transition-all placeholder:font-normal placeholder:text-gray-400 focus:border-[#C68E58] focus:ring-1 focus:ring-[#C68E58] focus:outline-none dark:border-[#3c2317] dark:bg-transparent dark:text-[#EAE0D5] dark:placeholder:text-[#6A5A4F] dark:focus:border-[#6A422D] dark:focus:ring-[#6A422D]"
                  />
                </div>

                {/* Password */}
                {loginMethod === "password" && (
                  <div className="relative animate-in fade-in slide-in-from-top-2">
                    <input
                      type={showPassword ? "text" : "password"}
                      dir="ltr"
                      placeholder="رمز عبور"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="h-14 w-full rounded-2xl border border-gray-100 bg-gray-50 px-12 text-left tracking-widest text-[#2C1E16] transition-all placeholder:text-right placeholder:tracking-normal placeholder:text-gray-400 focus:border-[#C68E58] focus:ring-1 focus:ring-[#C68E58] focus:outline-none dark:border-[#3c2317] dark:bg-transparent dark:text-[#EAE0D5] dark:placeholder:text-[#6A5A4F] dark:focus:border-[#6A422D] dark:focus:ring-[#6A422D]"
                    />

                    <Key className="absolute top-4 left-4 h-5 w-5 text-gray-400 dark:text-[#6A5A4F]" />

                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute top-4 right-4 text-gray-400 transition-colors hover:text-gray-600 dark:text-[#6A5A4F] dark:hover:text-[#A1A1A1]"
                    >
                      {showPassword ? (
                        <EyeOff className="h-5 w-5" />
                      ) : (
                        <Eye className="h-5 w-5" />
                      )}
                    </button>
                  </div>
                )}

                {/* Submit */}
                <Button
                  type="submit"
                  disabled={
                    isLoading ||
                    phoneNumber.length < 11 ||
                    (loginMethod === "password" && !password.trim())
                  }
                  className="mt-2 flex h-14 w-full items-center justify-center gap-2 rounded-2xl bg-[#C68E58] text-lg font-bold text-white shadow-md transition-all hover:bg-[#A87242] active:scale-95 disabled:opacity-50 dark:bg-[#6A422D] dark:text-[#F3E8E0] dark:shadow-none dark:hover:bg-[#5A3826]"
                >
                  {isLoading ? (
                    <Loader2 className="h-5 w-5 animate-spin text-white dark:text-[#F3E8E0]" />
                  ) : loginMethod === "otp" ? (
                    "تایید و دریافت کد"
                  ) : (
                    "ورود به حساب کاربری"
                  )}
                </Button>
              </form>
            </div>
          )}

          {/* ========================================== */}
          {/* OTP STEP */}
          {/* ========================================== */}

          {step === "otp" && (
            <form
              onSubmit={handleOtpSubmit}
              className="animate-in space-y-6 duration-300 fade-in slide-in-from-left-4"
            >
              <div className="mb-6 text-center text-sm leading-relaxed font-medium">
                {isUserExists ? (
                  <p className="text-green-700 transition-colors dark:text-green-400">
                    حساب کاربری با شماره موبایل{" "}
                    <span className="mx-1 inline-block font-bold dir-ltr">
                      {phoneNumber}
                    </span>{" "}
                    یافت شد.
                  </p>
                ) : (
                  <p className="text-[#8C7A6B] transition-colors dark:text-[#A1A1A1]">
                    حساب کاربری با شماره موبایل{" "}
                    <span className="mx-1 inline-block font-bold dir-ltr">
                      {phoneNumber}
                    </span>{" "}
                    وجود ندارد. جهت ساخت حساب کاربری جدید کد تایید پیامک شده را
                    وارد کنید.
                  </p>
                )}
              </div>

              {/* Phone Number */}
              <div className="mb-2 flex items-center justify-between px-1 text-sm">
                <span className="font-medium text-gray-600 transition-colors dark:text-[#A1A1A1]">
                  کد ارسال شده به شماره:
                </span>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setStep("phone");
                      setOtpCode("");
                      setError("");
                    }}
                    className="text-[#D4A373] transition-colors hover:text-[#4A3022] dark:text-[#C68E58] dark:hover:text-[#FFD7BA]"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </button>

                  <span className="font-bold text-[#2C1E16] transition-colors dir-ltr dark:text-[#EAE0D5]">
                    {phoneNumber}
                  </span>
                </div>
              </div>

              {/* OTP Input */}
              <div className="space-y-2 text-center">
                <input
                  id="otp"
                  type="text"
                  dir="ltr"
                  placeholder="_ _ _ _ _ _"
                  maxLength={6}
                  value={otpCode}
                  onChange={(e) =>
                    setOtpCode(e.target.value.replace(/\D/g, ""))
                  }
                  className="h-14 w-full rounded-2xl border border-gray-100 bg-gray-50 px-4 text-center text-2xl font-black tracking-[0.5em] text-[#2C1E16] transition-all placeholder:font-normal placeholder:tracking-normal placeholder:text-gray-300 focus:border-[#C68E58] focus:ring-1 focus:ring-[#C68E58] focus:outline-none dark:border-[#3c2317] dark:bg-transparent dark:text-[#EAE0D5] dark:placeholder:text-[#6A5A4F] dark:focus:border-[#6A422D] dark:focus:ring-[#6A422D]"
                />
              </div>

              {/* Verify OTP */}
              <Button
                type="submit"
                disabled={isLoading || otpCode.length !== 6}
                className="flex h-14 w-full items-center justify-center gap-2 rounded-2xl bg-[#C68E58] text-lg font-bold text-white shadow-md transition-all hover:bg-[#A87242] active:scale-95 disabled:opacity-50 dark:bg-[#6A422D] dark:text-[#F3E8E0] dark:shadow-none dark:hover:bg-[#5A3826]"
              >
                {isLoading ? (
                  <Loader2 className="h-5 w-5 animate-spin text-white dark:text-[#F3E8E0]" />
                ) : (
                  "تایید کد و ورود"
                )}
              </Button>

              {/* Resend OTP */}
              <div className="mt-6 h-[20px] text-center">
                <OtpTimer
                  initialTime={180}
                  isLoading={isLoading}
                  onResend={handleResendCode}
                />
              </div>
            </form>
          )}
        </div>
      </div>
    </>
  );
}

// ==========================================
// LOGIN PAGE
// ==========================================

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#FCF9F5] dark:bg-[#1A1412]">
          <Loader2 className="h-8 w-8 animate-spin text-[#C68E58]" />
        </div>
      }
    >
      <LoginContent />
    </Suspense>
  );
}
