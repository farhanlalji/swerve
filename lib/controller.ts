// Data-controller details shown on the privacy notice. Set these in Vercel's environment variables.
export const CONTROLLER = {
  name: process.env.NEXT_PUBLIC_CONTROLLER_NAME || "",
  icoNumber: process.env.NEXT_PUBLIC_ICO_NUMBER || "",
  contact: process.env.NEXT_PUBLIC_PRIVACY_CONTACT || "",
  retention: process.env.NEXT_PUBLIC_RETENTION || "five years from the end of the study"
};
