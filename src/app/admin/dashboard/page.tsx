import { redirect } from "next/navigation";
import { AdminDashboard } from "@/components/admin/admin-dashboard";
import { createServerSupabase, createServiceSupabase } from "@/lib/supabase/server";
import type { Property } from "@/lib/types";

export const dynamic = "force-dynamic";
export const metadata = {
  title: "Admin Dashboard"
};

export default async function AdminDashboardPage() {
  const adminEmail = process.env.ADMIN_EMAIL;
  const supabaseAuth = await createServerSupabase();
  const {
    data: { user }
  } = await supabaseAuth.auth.getUser();

  if (!adminEmail || user?.email?.toLowerCase() !== adminEmail.toLowerCase()) {
    redirect("/admin/login");
  }

  const supabase = createServiceSupabase();
  const { data, error } = await supabase.from("properties").select("*").order("created_at", { ascending: false });

  if (error) {
    throw new Error(error.message);
  }

  return <AdminDashboard properties={(data || []) as Property[]} adminEmail={adminEmail} />;
}
