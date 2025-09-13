export type MessagePayload = {
    name: string;
    phone: string;
    message: string;
};

export type FieldErrors = Partial<Record<"name" | "phone" | "message", string>>;