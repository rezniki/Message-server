import type { MessagePayload, FieldErrors } from "./types";

const PHONE_RE = /^(\+375|80)\d{9}$/; // ровно +375XXXXXXXXX или 80XXXXXXXXX

export function validateMessage(payload: MessagePayload): FieldErrors {
    const errors: FieldErrors = {};
    const name = (payload.name ?? "").trim();
    const phone = (payload.phone ?? "").trim();
    const message = (payload.message ?? "").trim();

    if (name.length < 2) errors.name = "Имя должно быть не короче 2 символов";
    if (!PHONE_RE.test(phone))
        errors.phone = "Телефон должен быть в формате +375XXXXXXXXX или 80XXXXXXXXX";
    if (message.length < 2) errors.message = "Сообщение должно быть не короче 2 символов";

    return errors;
    }

    export function hasErrors(errors: FieldErrors): boolean {
    return Object.keys(errors).length > 0;
}
