"use client";

import { FormEvent, useEffect, useState } from "react";
import { intentLabel } from "@/lib/registration";

type Row = {
  id: number;
  created_at: string;
  name: string;
  phone: string;
  email: string | null;
  instagram: string | null;
  business: string;
  intent: string;
  comment: string | null;
};

export function AdminPanel({ configured }: { configured: boolean }) {
  const [rows, setRows] = useState<Row[] | null>(null);
  const [error, setError] = useState("");
  const [password, setPassword] = useState("");

  async function load() {
    const response = await fetch("/api/admin/registrations");
    if (response.status === 401) {
      setRows(null);
      return;
    }
    if (!response.ok) {
      setError("Не удалось загрузить заявки.");
      return;
    }
    const payload = (await response.json()) as { registrations: Row[] };
    setRows(payload.registrations);
  }

  useEffect(() => {
    if (configured) void load();
  }, [configured]);

  async function onLogin(event: FormEvent) {
    event.preventDefault();
    setError("");
    const response = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    const payload = (await response.json()) as { error?: string };
    if (!response.ok) {
      setError(payload.error || "Неверный пароль.");
      return;
    }
    setPassword("");
    await load();
  }

  if (!configured) {
    return <p className="admin-note">Доступ организатора ещё не настроен.</p>;
  }

  if (!rows) {
    return (
      <form className="admin-login" onSubmit={onLogin}>
        <label>
          Пароль организатора
          <input
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            autoComplete="current-password"
            required
          />
        </label>
        {error ? <p className="form-error">{error}</p> : null}
        <button className="gold-btn" type="submit">
          Войти
        </button>
      </form>
    );
  }

  return (
    <div className="admin-table-wrap">
      <p className="admin-note">Заявок: {rows.length}</p>
      {rows.length === 0 ? <p>Пока нет регистраций.</p> : null}
      <table className="admin-table">
        <thead>
          <tr>
            <th>Когда</th>
            <th>Имя</th>
            <th>Контакты</th>
            <th>Бизнес</th>
            <th>Формат</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id}>
              <td>{new Date(row.created_at).toLocaleString("ru-RU")}</td>
              <td>{row.name}</td>
              <td>
                {row.phone}
                {row.email ? (
                  <>
                    <br />
                    {row.email}
                  </>
                ) : null}
                {row.instagram ? (
                  <>
                    <br />@{row.instagram}
                  </>
                ) : null}
              </td>
              <td>
                {row.business}
                {row.comment ? <p className="admin-comment">{row.comment}</p> : null}
              </td>
              <td>{intentLabel(row.intent)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
