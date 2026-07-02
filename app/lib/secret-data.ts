export type MemberTier = 1 | 2;

export type MemberProfile = {
  name: string;
  email: string;
  tier: MemberTier;
  joinedAt: string;
};

export type SignupPayload = {
  name: string;
  email: string;
  password: string;
  tier: MemberTier;
};

export type LoginPayload = {
  email: string;
  password: string;
};

export type UserDocument = {
  name: string;
  email: string;
  passwordHash: string;
  tier: MemberTier;
  joinedAt: string;
  updatedAt: string;
  paymentStatus: "pending" | "active";
};

export type MembershipPlan = {
  tier: MemberTier;
  title: string;
  price: string;
  badge: string;
  summary: string;
  perks: string[];
};

export type MaskItem = {
  name: string;
  price: string;
  requiredTier: MemberTier;
  description: string;
  origin: string;
};

export const MEMBER_STORAGE_KEY = "orden-velada-member";

export const membershipPlans: MembershipPlan[] = [
  {
    tier: 1,
    title: "Novicio del Velo",
    price: "12 € / mes",
    badge: "Acceso inicial",
    summary:
      "Para quienes apenas oyen el rumor de la conspiración y quieren entrar con discreción.",
    perks: [
      "Acceso a las reuniones de baja formalidad",
      "Máscaras básicas de ceremonia",
      "Boletines cifrados y saludos correctos",
    ],
  },
  {
    tier: 2,
    title: "Consejo de Obsidiana",
    price: "28 € / mes",
    badge: "Nivel de mando",
    summary:
      "Para miembros que ya conocen el protocolo, la agenda y el precio real de una buena máscara.",
    perks: [
      "Todo lo del nivel anterior",
      "Catálogo completo de máscaras",
      "Acceso a adquisiciones reservadas y piezas premium",
    ],
  },
];

export const maskCatalog: MaskItem[] = [
  {
    name: "Máscara de Ceniza",
    price: "18 €",
    requiredTier: 1,
    description:
      "Lienzo sobrio, ideal para los juramentos silenciosos y las entradas sin aplauso.",
    origin: "Colección de iniciación",
  },
  {
    name: "Máscara del Cuervo",
    price: "34 €",
    requiredTier: 1,
    description:
      "Nacar negro con pátina ceremonial. Parece simple hasta que la luz la toca.",
    origin: "Archivo del ala este",
  },
  {
    name: "Máscara del Cónclave",
    price: "58 €",
    requiredTier: 2,
    description:
      "Reservada para las firmas importantes y las decisiones que nunca se comentan dos veces.",
    origin: "Cámara de altas esferas",
  },
  {
    name: "Máscara de Señor Supremo",
    price: "99 €",
    requiredTier: 2,
    description:
      "Un objeto imposible de confundir con algo inocente. Solo para mandos del segundo círculo.",
    origin: "Tesoro interior",
  },
];

export const societyPillars = [
  "Reserva absoluta: lo que ocurre en la sociedad, se queda entre cortinas.",
  "Etiqueta rigurosa: la conspiración también tiene modales.",
  "Diseño ceremonial: cada máscara debe parecer más antigua de lo que es.",
];