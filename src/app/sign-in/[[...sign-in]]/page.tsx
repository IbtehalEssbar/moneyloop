// "use client";
import { SignIn } from "@clerk/nextjs";

export default function SignInPage() {
  return (
    <main className="min-h-screen bg-white flex items-center justify-start pl-8">
      <div className="w-full max-w-md p-6">
        <SignIn routing="path" afterSignInUrl="/" />
      </div>
    </main>
  );
}