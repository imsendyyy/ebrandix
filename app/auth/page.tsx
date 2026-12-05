// /app/auth/page.tsx


import AuthForm from "./AuthForm";
import AuthVisual from "./AuthVisual";

export const metadata = {
  title: "Ebrandix Auth | Login or Create Account",
  description:
    "Login or sign up to Ebrandix and start generating ready-to-use social media posts for your business automatically.",
  keywords: [
    "social media automation",
    "business marketing tools",
    "instagram post generator",
    "Ebrandix",
  ],
};

export default function AuthPage() {

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9FC] text-[#191326] lg:h-screen lg:flex-row lg:overflow-hidden">

      {/* LEFT SIDE */}
      <AuthVisual />

      {/* RIGHT SIDE */}
      <div className="flex w-full flex-1 items-center justify-center p-5 sm:p-8 lg:h-screen lg:w-1/2 lg:flex-none lg:overflow-y-auto lg:p-10">
        <AuthForm />
      </div>
    </div>
  );
}

