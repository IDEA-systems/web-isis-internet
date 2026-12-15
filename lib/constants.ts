export const plans = [
  {
    name: 'Plan Básico',
    speed: '20',
    price: '300.00',
    detail: 'Ideal para hogares con menos de 10 dispositivos.',
    color: 'green',
    features: [
      { label: '1er mes de servicio gratis', included: true },
      { label: '1 cuenta IPTV incluida', included: false },
      { label: '1 prórroga por mes', included: false }
    ],
  },
  {
    name: 'Plan Profesional',
    speed: '60',
    price: '350.00',
    detail: 'Ideal para estudiantes de nivel básico, primaria, secundaria, etc.',
    color: 'blue',
    features: [
      { label: '1 cuenta IPTV incluida', included: true },
      { label: '1er mes de servicio gratis', included: true },
      { label: '1 prórroga por mes', included: false },
    ],
  },
  {
    name: 'Plan Premium',
    speed: '80',
    price: '450.00',
    detail: 'Ideal para hogares con más de 10 dispositivos en el hogar.',
    color: 'red',
    features: [
      { label: '2 cuentas IPTV incluidas', included: true },
      { label: '1er mes de servicio gratis', included: true },
      { label: '1 prórroga por mes', included: true }
    ],
  },
  {
    name: 'Plan Libre',
    speed: '150',
    price: '500.00',
    detail: 'Para profesionales que necesitan una conexión que rinda.',
    color: 'blue',
    features: [
      { label: '3 cuentas IPTV incluidas', included: true },
      { label: '1er mes de servicio gratis', included: true },
      { label: '1 prórroga por mes', included: true }
    ],
  },
];

export const planColorClasses: Record<string, string> = {
  blue: 'text-blue',
  green: 'text-green',
  red: 'text-red',
}

export const municipalities = [
  "Cárdenas", 
  "Huimanguillo"
];

export const zones = [
  "C-17",
  "C-34",
  "C-33",
  "C-41",
  "Bajío",
  "Obrera",
  "San Fernando",
  "Pino Suárez",
  "Progreso",
  "Zamora",
  "Santana",
  "Mecatepec",
  "Invitab",
  "Guadalupe Victoria",
  "Jacinto López",
  "Río Seco",
  "Tecominoacán",
  "Petrolera",
  "Pomoca",
  "El Toloque",
  "Nuevo Progreso",
  "Tascoob",
];