"use client";

import { FormEvent, useState } from "react";

const intents = [
  { value: "gift", label: "Хочу разбор в подарок" },
  { value: "spectator", label: "Билет зрителя, 55 BYN" },
  { value: "both", label: "И разбор, и билет" },
] as const;

export function RegistrationForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState("");

  function onInvalid(event: FormEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const field = event.currentTarget;
    if (field.validity.valueMissing) field.setCustomValidity("Заполните это поле.");
    else if (field.validity.typeMismatch) field.setCustomValidity("Проверьте значение поля.");
    else field.setCustomValidity("Проверьте значение поля.");
  }

  function clearValidity(event: FormEvent<HTMLInputElement | HTMLTextAreaElement>) {
    event.currentTarget.setCustomValidity("");
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setStatus("sending");

    const form = event.currentTarget;
    const data = new FormData(form);

    try {
      const response = await fetch("/api/registrations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          phone: data.get("phone"),
          email: data.get("email"),
          instagram: data.get("instagram"),
          business: data.get("business"),
          intent: data.get("intent"),
          comment: data.get("comment"),
          consent: data.get("consent") === "on",
          website: data.get("website"),
        }),
      });
      const payload = (await response.json()) as { error?: string };
      if (!response.ok) {
        setStatus("idle");
        setError(payload.error || "Не удалось отправить заявку.");
        return;
      }
      setStatus("done");
      form.reset();
    } catch {
      setStatus("idle");
      setError("Нет связи с сервером. Попробуйте ещё раз.");
    }
  }

  if (status === "done") {
    return (
      <div className="form-success" role="status">
        <p className="eyebrow">Заявка принята</p>
        <h3>Спасибо. Мы получили вашу регистрацию.</h3>
        <p>
          10 января определим трёх победителей. Встреча пройдёт 16 января в Минске.
          Если вы выбрали билет зрителя, организатор свяжется с вами для подтверждения.
        </p>
      </div>
    );
  }

  return (
    <form className="reg-form" onSubmit={onSubmit}>
      <div className="form-grid">
        <label>
          Имя
          <input name="name" autoComplete="name" required minLength={2} maxLength={80} onInvalid={onInvalid} onInput={clearValidity} />
        </label>
        <label>
          Телефон
          <input name="phone" type="tel" autoComplete="tel" required placeholder="+375" onInvalid={onInvalid} onInput={clearValidity} />
        </label>
        <label>
          Почта
          <input name="email" type="email" autoComplete="email" required onInvalid={onInvalid} onInput={clearValidity} />
        </label>
        <label>
          Instagram
          <input name="instagram" autoComplete="username" placeholder="@username" maxLength={60} />
        </label>
      </div>

      <label>
        Бизнес или ниша
        <input name="business" required minLength={2} maxLength={140} onInvalid={onInvalid} onInput={clearValidity} />
      </label>

      <fieldset>
        <legend>Формат участия</legend>
        <div className="intent-list">
          {intents.map((intent, index) => (
            <label key={intent.value} className="intent">
              <input
                type="radio"
                name="intent"
                value={intent.value}
                defaultChecked={index === 0}
                required
              />
              <span>{intent.label}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <label>
        Коротко о бизнесе
        <textarea name="comment" rows={4} maxLength={500} placeholder="Чем занимаетесь и что хотите разобрать" />
      </label>

      <label className="hp" aria-hidden="true">
        Сайт
        <input name="website" tabIndex={-1} autoComplete="off" />
      </label>

      <label className="consent">
        <input name="consent" type="checkbox" required onInvalid={onInvalid} onInput={clearValidity} />
        <span>Согласен на обработку данных для регистрации на встречу и розыгрыш разбора.</span>
      </label>

      {error ? <p className="form-error">{error}</p> : null}

      <button className="gold-btn" type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Отправляем…" : "Зарегистрироваться"}
      </button>
    </form>
  );
}
