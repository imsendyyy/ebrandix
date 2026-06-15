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
    <div className="min-h-screen flex bg-[#0F172A] text-white">
      
      {/* LEFT SIDE */}
      <AuthVisual />

      {/* RIGHT SIDE */}
      <div className="flex w-full lg:w-1/2 items-center justify-center p-6">
        
        <AuthForm />
      </div>
    </div>
  );
}

