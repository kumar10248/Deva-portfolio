"use client";

import emailjs from "@emailjs/browser";
import React, { FormEvent, useRef, useState } from "react";
import { profile } from "@/constants/profile";

type FieldName = "name" | "email" | "message";
type Values = Record<FieldName, string>;
type Errors = Partial<Record<FieldName, string>>;
type Status = "idle" | "sending" | "sent" | "failed";

const emptyValues: Values = { name: "", email: "", message: "" };
const fieldOrder: FieldName[] = ["name", "email", "message"];

function validate(values: Values): Errors {
  const errors: Errors = {};
  if (!values.name.trim()) errors.name = "Enter your name.";
  if (!values.email.trim()) errors.email = "Enter your email address.";
  else if (!/^\S+@\S+\.\S+$/.test(values.email.trim()))
    errors.email = "Enter a full email address, such as name@example.com.";
  if (!values.message.trim()) errors.message = "Enter a message.";
  return errors;
}

async function sendMessage(values: Values) {
  const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
  const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
  const publicKey = process.env.NEXT_PUBLIC_EMAILJS_USER_ID;
  if (!serviceId || !templateId || !publicKey) {
    throw new Error("EmailJS environment variables are not configured.");
  }

  // Parameter names must match the EmailJS template.
  await emailjs.send(
    serviceId,
    templateId,
    {
      name: values.name,
      email: values.email,
      message: values.message,
      from_name: values.name,
      reply_to: values.email,
    },
    publicKey
  );
}

const FieldError = ({ id, message }: { id: string; message?: string }) =>
  message ? (
    <p id={id} className="mt-1.5 text-sm text-danger">
      {message}
    </p>
  ) : null;

export const Contact = () => {
  const [values, setValues] = useState<Values>(emptyValues);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const form = useRef<HTMLFormElement>(null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "sending") return;

    const nextErrors = validate(values);
    setErrors(nextErrors);
    const firstInvalid = fieldOrder.find((field) => nextErrors[field]);
    if (firstInvalid) {
      setStatus("idle");
      form.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }

    setStatus("sending");
    try {
      await sendMessage(values);
      setValues(emptyValues);
      setStatus("sent");
    } catch (error) {
      console.error("Error sending email:", error);
      setStatus("failed");
    }
  };

  const fieldProps = (field: FieldName) => ({
    id: field,
    name: field,
    value: values[field],
    required: true,
    readOnly: status === "sending",
    className: "field",
    "aria-invalid": Boolean(errors[field]),
    "aria-describedby": errors[field] ? `${field}-error` : undefined,
    onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const { value } = event.target;
      setValues((current) => ({ ...current, [field]: value }));
      setErrors((current) => ({ ...current, [field]: undefined }));
      if (status !== "sending") setStatus("idle");
    },
  });

  return (
    <form ref={form} onSubmit={handleSubmit} noValidate className="space-y-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1.5 block text-sm font-medium">
            Name
          </label>
          <input type="text" autoComplete="name" {...fieldProps("name")} />
          <FieldError id="name-error" message={errors.name} />
        </div>
        <div>
          <label htmlFor="email" className="mb-1.5 block text-sm font-medium">
            Email address
          </label>
          <input type="email" autoComplete="email" {...fieldProps("email")} />
          <FieldError id="email-error" message={errors.email} />
        </div>
      </div>
      <div>
        <label htmlFor="message" className="mb-1.5 block text-sm font-medium">
          Message
        </label>
        <textarea rows={7} {...fieldProps("message")} />
        <FieldError id="message-error" message={errors.message} />
      </div>

      <button type="submit" disabled={status === "sending"} className="button-primary">
        {status === "sending" ? "Sending…" : "Send message"}
      </button>

      <div role="status">
        {status === "sent" && (
          <p className="border-l-2 border-accent pl-4">
            Message sent. I’ll reply to the address you gave.
          </p>
        )}
        {status === "failed" && (
          <p className="border-l-2 border-danger pl-4">
            Your message could not be sent, but the text is still here. Try again, or email{" "}
            <a href={`mailto:${profile.email}`} className="text-link">
              {profile.email}
            </a>
            .
          </p>
        )}
      </div>
    </form>
  );
};
