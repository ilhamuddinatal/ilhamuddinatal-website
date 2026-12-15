import { AdminClient } from "@/components/admin-client";

// Protected by Supabase Auth + RLS when configured; locked setup state otherwise.
export default function AdminPage() {
  return <AdminClient />;
}
