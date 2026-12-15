import React from "react";
import axios from "axios";

import { 
  LoaderCircle, 
  Phone, 
  ShieldCheck, 
  Wifi 
} from "lucide-react";

const TELEGRAM_API = import.meta.env.VITE_TELEGRAM_URL;
const TELEGRAM_USER = import.meta.env.VITE_TELEGRAM_USER;

type FormNotice = { 
  type: "success" | "error"; 
  message: string 
};

export default function CallRequest() {
  const [phone, setPhone] = React.useState("");
  const [isSending, setIsSending] = React.useState(false);
  const [notice, setNotice] = React.useState<FormNotice | null>(null);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setIsSending(true);
    setNotice(null);

    try {
      await axios.post(TELEGRAM_API, {
        chat_id: TELEGRAM_USER,
        text: `Solicitud de contacto desde Web ISIS Internet: ${phone}`
      });

      setNotice({
        type: "success",
        message: "¡Listo! Nuestro equipo se comunicará contigo pronto.",
      });
    } catch (error) {
      setNotice({
        type: "error",
        message: "Ocurrió un error intente más tarde.",
      });
    } finally {
      setIsSending(false);
    }
  }

  return (
    <section className="relative overflow-hidden bg-primary lg:py-20 py-10 text-white">
      <div
        aria-hidden="true"
        className="absolute -right-24 -top-32 size-96 rounded-full bg-blue/30 blur-3xl"
      />
      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 lg:grid-cols-[1fr_0.8fr] lg:px-8">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-2 text-xs font-bold tracking-wide text-white/90">
            <Wifi aria-hidden="true" size={15} /> INTERNET PARA TU HOGAR O NEGOCIO
          </span>
          <h1 className="my-6 text-balance text-[clamp(3.35rem,5.5vw,4.75rem)] font-extrabold leading-[0.98] tracking-[-0.075em] text-white">
            Contrata tu próximo plan de internet.
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg">
            Déjanos tus datos y te ayudamos a elegir el plan ideal, confirmar
            cobertura y coordinar tu instalación.
          </p>
        </div>
        <form
          onSubmit={handleSubmit}
          className="rounded-[1.75rem] border border-white/15 bg-white p-6 text-primary shadow-2xl shadow-black/15 sm:p-8"
        >
          <div className="flex items-start gap-4">
            <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-green/10 text-green">
              <Phone aria-hidden="true" size={22} />
            </span>
            <div>
              <h2 className="text-xl font-extrabold tracking-tight">
                ¿Prefieres que te llamemos?
              </h2>
              <p className="mt-1 text-sm leading-relaxed text-primary/60">
                Comparte tu teléfono y soporte te contactará para darte
                información más precisa.
              </p>
            </div>
          </div>

          <label htmlFor="callback-phone" className="mt-6 block text-sm font-bold">
            Número de teléfono o WhatsApp
          </label>
          <div className="mt-2 flex flex-col gap-3 sm:flex-row">
            <input
              id="callback-phone"
              name="callback-phone"
              type="tel"
              autoComplete="tel"
              inputMode="tel"
              pattern="[+0-9()\\s-]{8,20}"
              maxLength={20}
              required
              value={phone}
              onChange={(event) => setPhone(event.target.value)}
              placeholder="Ej. 937 123 4567"
              className="min-w-0 flex-1 rounded-xl border border-primary/15 px-4 py-3 text-sm outline-none transition focus:border-blue focus:ring-4 focus:ring-blue/10"
            />
            <button
              type="submit"
              disabled={isSending}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue px-5 py-3 text-sm font-bold text-white transition hover:bg-blue/90 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isSending ? (
                <LoaderCircle aria-hidden="true" className="animate-spin" size={17} />
              ) : (
                <Phone aria-hidden="true" size={17} />
              )}
              {isSending ? "Enviando..." : "Solicitar llamada"}
            </button>
          </div>
          {notice && (
            <p role="status" className={`mt-4 text-sm font-semibold ${notice.type === "success" ? "text-green" : "text-red"}`}>
              {notice.message}
            </p>
          )}
          <p className="mt-4 flex items-center gap-2 text-xs text-primary/50">
            <ShieldCheck aria-hidden="true" size={15} /> Usaremos tu número únicamente para contactarte sobre el servicio.
          </p>
        </form>
      </div>
    </section>
  );
}