import React from "react";
import axios from "axios";

import { 
  CheckCircle2, 
  LoaderCircle, 
  MapPin, 
  MessageCircle, 
  Send, 
  ShieldCheck 
} from "lucide-react";

import { plans } from "@/lib/constants";

type FormNotice = {
  type: "success" | "error";
  message: string
};

type HireRequest = {
  type: "hire";
  fullName: string;
  email: string;
  phone: string;
  plan: string;
  ubicacion: string;
  address: string;
};

const TELEGRAM_API = import.meta.env.VITE_TELEGRAM_URL;
const TELEGRAM_USER = import.meta.env.VITE_TELEGRAM_USER

function isGoogleMapsLocation(location: string) {
  const value = location.trim();
  const looksLikeUrl = /^https?:\/\//i.test(value)
    || /^www\./i.test(value)
    || /^([a-z0-9-]+\.)+[a-z]{2,}(?:[/:]|$)/i.test(value);

  if (!looksLikeUrl) {
    return true;
  }

  try {
    const url = new URL(/^https?:\/\//i.test(value) ? value : `https://${value}`);
    if (url.protocol !== "https:" && url.protocol !== "http:") {
      return false;
    }

    const hostname = url.hostname.toLowerCase();
    if (hostname === "maps.app.goo.gl") {
      return true;
    }

    if (hostname === "goo.gl") {
      return url.pathname.toLowerCase().startsWith("/maps");
    }

    const isGoogleDomain = /(^|\.)google\.[a-z.]+$/i.test(hostname);
    if (isGoogleDomain) {
      return hostname.startsWith("maps.google")
        || url.pathname.toLowerCase().startsWith("/maps");
    }

    return false;
  } catch {
    return false;
  }
}

export default function HireRequest() {
  const [isSending, setIsSending] = React.useState(false);
  const [notice, setNotice] = React.useState<FormNotice | null>(null);
  const [fullName, setFullName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [phone, setPhone] = React.useState("");
  const [plan, setPlan] = React.useState("");
  const [ubicacion, setUbicacion] = React.useState("");
  const [address, setAddress] = React.useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    
    setNotice(null);

    if (!isGoogleMapsLocation(ubicacion)) {
      setNotice({
        type: "error",
        message: "Ingresa un enlace de Google Maps válido o un Plus Code. No se permiten enlaces de otros sitios.",
      });
      document.getElementById("ubicacion")?.focus();
      return;
    }

    setIsSending(true);

    try {
      const message = [
        "Solicitud de instalación desde Web ISIS Internet\n",
        `Cliente: ${fullName}`,
        `Teléfono: ${phone}`,
        `Email: ${email}`,
        `Plan: ${plan}`,
        `Ubicación: ${ubicacion}`,
        `Dirección: ${address}`,
      ].join(`\n`);

      await axios.post(TELEGRAM_API, {
        chat_id: TELEGRAM_USER,
        text: message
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
    <section id="solicitud" className="bg-[#f6f9fc] py-14 sm:py-20">
      <div className="mx-auto grid max-w-7xl items-start gap-10 px-5 lg:grid-cols-[0.7fr_1.3fr] lg:px-8">
        <div className="lg:sticky lg:top-28">
          <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.2em] text-blue">
            EMPIEZA AQUÍ
          </p>
          <h2 className="text-balance lg:text-5xl text-3xl font-extrabold leading-tight tracking-[-0.055em] text-primary">
            Instalación gratis.
          </h2>
          <p className="mt-4 leading-relaxed text-primary/65">
            Contrata directamente desde nuestra página web y la instalación es completamente gratis, solo debes pagar tu primer mes de servicio, notifica a más personas y puedes obtener descuentos en mensualidades futuras.
          </p>
          <div className="mt-7 flex items-start gap-3 rounded-2xl border border-primary/10 bg-white p-4 text-sm leading-relaxed text-primary/65">
            <MapPin aria-hidden="true" className="mt-0.5 shrink-0 text-blue" size={19} />
            <span>
              Indica tu zona y una referencia de domicilio para revisar la
              cobertura disponible.
            </span>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-[1.75rem] border border-primary/10 bg-white p-5 shadow-sm sm:p-8"
        >
          <div className="mb-7 flex items-center gap-3 border-b border-primary/10 pb-5">
            <span className="grid size-11 place-items-center rounded-xl bg-blue/10 text-blue">
              <MessageCircle aria-hidden="true" size={20} />
            </span>
            <div>
              <h3 className="font-extrabold text-primary">Solicitud de contratación</h3>
              <p className="mt-0.5 text-xs text-primary/55">Todos los campos son obligatorios</p>
            </div>
          </div>

          <div className="grid gap-x-5 gap-y-5 sm:grid-cols-2">
            <label className="block text-sm font-bold sm:col-span-2" htmlFor="fullName">
              Nombre completo
              <input
                required
                id="fullName"
                name="fullName"
                autoComplete="name"
                minLength={3}
                maxLength={120}
                value={fullName}
                onChange={(event) => setFullName(event.target.value)}
                className="mt-2 w-full rounded-xl border border-primary/15 bg-white px-4 py-3 text-sm text-primary outline-none transition focus:border-blue focus:ring-4 focus:ring-blue/10"
                placeholder="Nombre y apellidos"
              />
            </label>

            <label className="block text-sm font-bold" htmlFor="email">
              Correo electrónico
              <input
                required
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                maxLength={254}
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="mt-2 w-full rounded-xl border border-primary/15 bg-white px-4 py-3 text-sm text-primary outline-none transition focus:border-blue focus:ring-4 focus:ring-blue/10"
                placeholder="tu@correo.com"
              />
            </label>

            <label className="block text-sm font-bold" htmlFor="phone">
              Teléfono o WhatsApp
              <input
                required
                id="phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                inputMode="tel"
                pattern="[+0-9()\\s-]{8,20}"
                maxLength={20}
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
                className="mt-2 w-full rounded-xl border border-primary/15 bg-white px-4 py-3 text-sm text-primary outline-none transition focus:border-blue focus:ring-4 focus:ring-blue/10"
                placeholder="Ej. 937 123 4567"
              />
            </label>

            <label className="block text-sm font-bold" htmlFor="plan">
              Plan a contratar
              <select 
                required 
                id="plan" 
                name="plan" 
                value={plan}
                onChange={(event) => setPlan(event.target.value)}
                className="mt-2 w-full rounded-xl border border-primary/15 bg-white px-4 py-3 text-sm text-primary outline-none transition focus:border-blue focus:ring-4 focus:ring-blue/10"
              >
                <option value="" disabled>Selecciona un plan</option>
                {plans.map((plan) => (
                  <option key={plan.name} value={`${plan.name} · ${plan.speed} Mbps`}>
                    {plan.name} · {plan.speed} Mbps · ${plan.price}/mes
                  </option>
                ))}
              </select>
            </label>

            <label className="block text-sm font-bold" htmlFor="ubicacion">
              Ubicación
              <input
                id="ubicacion"
                name="ubicacion"
                required
                maxLength={120}
                className="mt-2 w-full rounded-xl border border-primary/15 bg-white px-4 py-3 text-sm text-primary outline-none transition focus:border-blue focus:ring-4 focus:ring-blue/10"
                placeholder="Enlace de Google Maps o XJPC+QC, Cárdenas, Tab."
                value={ubicacion}
                onChange={(event) => setUbicacion(event.target.value)}
              />
            </label>

            <label className="block text-sm font-bold sm:col-span-2" htmlFor="address">
              Dirección con referencia
              <textarea
                required
                id="address"
                name="address"
                autoComplete="street-address"
                minLength={8}
                maxLength={500}
                rows={3}
                className={`mt-2 w-full rounded-xl border border-primary/15 bg-white px-4 py-3 text-sm text-primary outline-none transition focus:border-blue focus:ring-4 focus:ring-blue/10 resize-y`}
                placeholder="Calle, número, colonia y alguna referencia para ubicarte"
                value={address}
                onChange={(event) => setAddress(event.target.value)}
              />
            </label>
          </div>

          <label className="mt-6 flex items-start gap-3 rounded-xl bg-[#f6f9fc] p-4 text-xs leading-relaxed text-primary/65">
            <input
              required
              name="consent"
              type="checkbox"
              className="mt-0.5 size-4 shrink-0 accent-blue"
            />
            <span>
              Autorizo el envío de mis datos al equipo de ISIS Internet para atender esta solicitud de contratación.
            </span>
          </label>

          {notice && (
            <p role="status" className={`mt-5 flex items-start gap-2 text-sm font-semibold ${notice.type === "success" ? "text-green" : "text-red"}`} >
              {notice.type === "success" && (
                <CheckCircle2 aria-hidden="true" className="mt-0.5 shrink-0" size={18} />
              )}
              {notice.message}
            </p>
          )}

          <button
            type="submit"
            disabled={isSending}
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-4 text-sm font-bold text-white transition hover:bg-blue disabled:cursor-not-allowed disabled:opacity-70"
          >
            {isSending ? (
              <>
                <LoaderCircle aria-hidden="true" className="animate-spin" size={18} />
                Enviando solicitud...
              </>
            ) : (
              <>
                <Send size={18}/> Enviar solicitud de contratación
              </>
            )}
          </button>
          <p className="mt-4 flex items-center justify-center gap-2 text-center text-xs text-primary/50">
            <ShieldCheck aria-hidden="true" size={15} />
            Tus datos se comparten de forma segura con nuestro equipo.
          </p>
        </form>
      </div>
    </section>
  )
}