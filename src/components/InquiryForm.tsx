import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";
import { rooms, site } from "@/data/site";

type Props = {
  /** "light" for dark green backgrounds, "dark" for cream backgrounds. */
  tone?: "light" | "dark";
};

/**
 * Enquiry form. There is no booking database any more — the form builds a
 * message and hands it to WhatsApp (or the guest's email app) so the villa
 * can reply directly.
 */
const InquiryForm = ({ tone = "dark" }: Props) => {
  const { toast } = useToast();
  const [params] = useSearchParams();

  const [form, setForm] = useState({
    name: "",
    contact: "",
    // If someone clicked "Ask about this room", that room is pre-filled.
    room: params.get("room") ?? "",
    arrival: "",
    nights: "",
    message: "",
  });

  const light = tone === "light";

  const fieldClass = light
    ? "w-full rounded-sm border border-cream/25 bg-cream/10 px-4 py-3 text-sm text-cream placeholder:text-cream/50 focus:border-sage focus:outline-none"
    : "w-full rounded-sm border border-border bg-card px-4 py-3 text-sm text-olive placeholder:text-muted-foreground focus:border-moss focus:outline-none";

  const labelClass = light
    ? "mb-1.5 block text-xs text-cream/70"
    : "mb-1.5 block text-xs text-muted-foreground";

  /** Turns the form into one readable message. */
  const buildMessage = () =>
    [
      `Hello ${site.name}, I would like to ask about a stay.`,
      ``,
      `Name: ${form.name}`,
      `Contact: ${form.contact}`,
      form.room ? `Room: ${form.room}` : "",
      form.arrival ? `Arriving: ${form.arrival}` : "",
      form.nights ? `Nights: ${form.nights}` : "",
      form.message ? `` : "",
      form.message,
    ]
      .filter(Boolean)
      .join("\n");

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();

    if (!form.name.trim() || !form.contact.trim()) {
      toast({
        title: "Two details are missing",
        description: "Add your name and a phone number or email so we can reply.",
        variant: "destructive",
      });
      return;
    }

    const url = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(buildMessage())}`;
    window.open(url, "_blank", "noopener,noreferrer");

    toast({
      title: "Message ready",
      description: "WhatsApp is open with your enquiry. Press send there to finish.",
    });
  };

  const mailtoHref = `mailto:${site.email}?subject=${encodeURIComponent(
    `Stay enquiry — ${form.name || "SeeNaaLee Villa"}`,
  )}&body=${encodeURIComponent(buildMessage())}`;

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className={labelClass} htmlFor="name">
            Your name
          </label>
          <input
            id="name"
            className={fieldClass}
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Nimal Perera"
            required
          />
        </div>
        <div>
          <label className={labelClass} htmlFor="contact">
            Phone or email
          </label>
          <input
            id="contact"
            className={fieldClass}
            value={form.contact}
            onChange={(e) => setForm({ ...form, contact: e.target.value })}
            placeholder="+94 7X XXX XXXX"
            required
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="sm:col-span-1">
          <label className={labelClass} htmlFor="arrival">
            Arrival date
          </label>
          <input
            id="arrival"
            type="date"
            className={fieldClass}
            value={form.arrival}
            onChange={(e) => setForm({ ...form, arrival: e.target.value })}
          />
        </div>
        <div className="sm:col-span-1">
          <label className={labelClass} htmlFor="nights">
            Nights
          </label>
          <input
            id="nights"
            type="number"
            min={1}
            className={fieldClass}
            value={form.nights}
            onChange={(e) => setForm({ ...form, nights: e.target.value })}
            placeholder="2"
          />
        </div>
        <div className="sm:col-span-1">
          <label className={labelClass} htmlFor="room">
            Room
          </label>
          <select
            id="room"
            className={fieldClass}
            value={form.room}
            onChange={(e) => setForm({ ...form, room: e.target.value })}
          >
            <option value="">Not sure yet</option>
            {rooms.map((room) => (
              <option key={room.slug} value={room.name} className="text-olive">
                {room.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className={labelClass} htmlFor="message">
          Anything else we should know?
        </label>
        <textarea
          id="message"
          rows={4}
          className={fieldClass}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          placeholder="Number of guests, airport pickup, meal requests…"
        />
      </div>

      <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center">
        <button
          type="submit"
          className="rounded-sm bg-moss px-7 py-3 text-sm text-cream transition-colors hover:bg-moss-light"
        >
          Send on WhatsApp
        </button>
        <a
          href={mailtoHref}
          className={`text-sm underline-offset-4 hover:underline ${
            light ? "text-sage" : "text-moss"
          }`}
        >
          or send it as an email
        </a>
      </div>
    </form>
  );
};

export default InquiryForm;
