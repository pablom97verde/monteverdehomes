import { Suspense } from "react";
import { LoginForm } from "@/components/admin/login-form";

export const metadata = {
  title: "Admin Login"
};

export default function AdminLoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-surface px-6">
      <div className="w-full max-w-md border border-outline-variant/10 bg-white p-8 shadow-2xl shadow-charcoal-black/10 dark:bg-charcoal-black">
        <span className="mb-4 block font-label-caps text-label-caps uppercase tracking-[0.3em] text-metallic-gold">Monteverde Homes</span>
        <h1 className="font-headline-lg text-headline-lg">Admin Access</h1>
        <p className="mt-3 text-on-surface-variant">Secure dashboard for property management.</p>
        <Suspense>
          <LoginForm />
        </Suspense>
      </div>
    </main>
  );
}
