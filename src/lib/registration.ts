export const intents = ["gift", "spectator", "both"] as const;
export type Intent = (typeof intents)[number];

export type RegistrationInput = {
  name: string;
  phone: string;
  business: string;
  intent: Intent;
  comment: string;
  consent: boolean;
  website: string;
};

const phonePattern = /^[+0-9()\-\s]{7,20}$/;

export function parseRegistration(body: unknown):
  | { ok: true; data: RegistrationInput }
  | { ok: false; error: string } {
  if (!body || typeof body !== "object") {
    return { ok: false, error: "Проверьте заполнение формы." };
  }

  const raw = body as Record<string, unknown>;
  const name = text(raw.name);
  const phone = text(raw.phone);
  const business = text(raw.business);
  const comment = text(raw.comment);
  const website = text(raw.website);
  const consent = raw.consent === true;

  if (website) return { ok: false, error: "Не удалось отправить заявку." };
  if (name.length < 2 || name.length > 80) return { ok: false, error: "Укажите имя." };
  if (!phonePattern.test(phone)) return { ok: false, error: "Укажите телефон." };
  if (business.length < 2 || business.length > 140) return { ok: false, error: "Укажите бизнес или нишу." };
  if (comment.length > 500) return { ok: false, error: "Комментарий слишком длинный." };
  if (!consent) return { ok: false, error: "Нужно согласие на обработку данных." };

  return {
    ok: true,
    data: {
      name,
      phone,
      business,
      intent: "spectator",
      comment,
      consent,
      website,
    },
  };
}

function text(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

export function intentLabel(intent: string): string {
  if (intent === "spectator") return "Билет зрителя";
  if (intent === "gift") return "Разбор в подарок";
  if (intent === "both") return "Разбор и билет";
  return "Билет зрителя";
}
