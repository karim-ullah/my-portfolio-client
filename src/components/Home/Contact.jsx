"use client";

import { useState } from "react";
import { Button, Input, TextArea } from "@heroui/react";
import { FaWhatsapp } from "react-icons/fa";
import { MdOutlineEmail, MdOutlinePhone } from "react-icons/md";
import SectionHeader from "@/components/shared/SectionHeader";
import SocialLinks from "@/components/shared/SocialLinks";
import { profile, socials, whatsappUrl } from "@/data/portfolio";

const initialForm = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

const Contact = () => {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const [statusMessage, setStatusMessage] = useState("");

  const updateField = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
  };

  const validate = () => {
    const nextErrors = {};

    if (!form.name.trim()) nextErrors.name = "Please enter your name.";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) nextErrors.email = "Please enter a valid email.";
    if (!form.subject.trim()) nextErrors.subject = "Please add a subject.";
    if (form.message.trim().length < 10) {
      nextErrors.message = "Please write at least 10 characters.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatusMessage("");

    if (!validate()) {
      setStatus("idle");
      return;
    }

    setStatus("loading");
    await new Promise((resolve) => setTimeout(resolve, 450));

    // Connect Formspree, EmailJS, Resend, or a custom Next.js API route here.
    setStatus("error");
    setStatusMessage(
      "The contact form UI is ready, but no email service is connected yet. Please use email, phone, or WhatsApp for now."
    );
  };

  return (
    <section id="contact" className="scroll-mt-20 bg-slate-900 py-20" aria-labelledby="contact-title">
      <div className="container">
        <SectionHeader
          eyebrow="Contact"
          title="Let us discuss"
          accent="your next product"
          description="Reach out through direct contact links or send a message once an email integration is connected."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="rounded-lg border border-white/10 bg-slate-950 p-6">
            <h2 id="contact-title" className="text-2xl font-bold text-white">
              Contact details
            </h2>
            <p className="mt-3 text-sm leading-7 text-slate-400">
              I am available for full-stack development work, product builds, and practical
              collaboration around React, Next.js, Node.js, Express, and MongoDB.
            </p>

            <div className="mt-6 space-y-3">
              <a
                href={`mailto:${profile.email}`}
                className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/[0.03] p-4 text-slate-300 outline-none transition hover:border-sky-400/40 hover:text-white focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                <MdOutlineEmail size={22} className="text-sky-300" aria-hidden="true" />
                <span>{profile.email}</span>
              </a>
              <a
                href={`tel:${profile.phone}`}
                className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/[0.03] p-4 text-slate-300 outline-none transition hover:border-sky-400/40 hover:text-white focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                <MdOutlinePhone size={22} className="text-sky-300" aria-hidden="true" />
                <span>{profile.phone}</span>
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/[0.03] p-4 text-slate-300 outline-none transition hover:border-sky-400/40 hover:text-white focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                <FaWhatsapp size={22} className="text-sky-300" aria-hidden="true" />
                <span>{profile.whatsapp}</span>
              </a>
            </div>

            <SocialLinks socials={socials} className="mt-6" />
          </div>

          <form
            onSubmit={handleSubmit}
            noValidate
            className="rounded-lg border border-white/10 bg-slate-950 p-6"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <Input
                label="Name"
                name="name"
                value={form.name}
                onChange={updateField}
                isInvalid={Boolean(errors.name)}
                errorMessage={errors.name}
                variant="bordered"
                classNames={{ inputWrapper: "rounded-lg border-white/10" }}
              />
              <Input
                label="Email"
                name="email"
                type="email"
                value={form.email}
                onChange={updateField}
                isInvalid={Boolean(errors.email)}
                errorMessage={errors.email}
                variant="bordered"
                classNames={{ inputWrapper: "rounded-lg border-white/10" }}
              />
              <Input
                label="Subject"
                name="subject"
                value={form.subject}
                onChange={updateField}
                isInvalid={Boolean(errors.subject)}
                errorMessage={errors.subject}
                variant="bordered"
                className="sm:col-span-2"
                classNames={{ inputWrapper: "rounded-lg border-white/10" }}
              />
              <TextArea
                label="Message"
                name="message"
                minRows={5}
                value={form.message}
                onChange={updateField}
                isInvalid={Boolean(errors.message)}
                errorMessage={errors.message}
                variant="bordered"
                className="sm:col-span-2"
                classNames={{ inputWrapper: "rounded-lg border-white/10" }}
              />
            </div>

            {statusMessage ? (
              <p
                className="mt-4 rounded-lg border border-amber-400/20 bg-amber-400/10 p-3 text-sm leading-6 text-amber-100"
                role="status"
              >
                {statusMessage}
              </p>
            ) : null}

            <Button
              type="submit"
              isLoading={status === "loading"}
              isDisabled={status === "loading"}
              className="mt-6 h-12 rounded-lg bg-sky-500 px-6 font-semibold text-slate-950"
            >
              Send Message
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
