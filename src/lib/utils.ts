import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPrice(price: string): string {
  return price;
}

export function scrollToSection(sectionId: string) {
  const element = document.getElementById(sectionId);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' });
  }
}

export function getWhatsAppUrl(message: string = 'Bonjour! Je souhaiterais discuter d\'un projet web avec vous'): string {
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/226XXXXXXXX?text=${encodedMessage}`;
}

export function getWhatsAppServiceUrl(serviceName: string): string {
  const message = `Bonjour! Je suis intéressé(e) par votre service: ${serviceName}`;
  return getWhatsAppUrl(message);
}

export function getWhatsAppProjectUrl(projectName: string): string {
  const message = `Bonjour! J'ai vu votre projet ${projectName} et j'aimerais en savoir plus`;
  return getWhatsAppUrl(message);
}
