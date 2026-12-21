import { AdminPanel } from "@/components/AdminPanel";
import { adminConfigured } from "@/lib/admin";

export const dynamic = "force-dynamic";

export default function AdminPage() {
  return (
    <main className="admin-page">
      <p className="eyebrow">Бизнес Минск</p>
      <h1>Заявки на встречу</h1>
      <AdminPanel configured={adminConfigured()} />
    </main>
  );
}
