import contactData from "../data/contact-data.json";

export function getWhatsAppLink(message = "Hola, quisiera consultar sobre sus servicios de desarrollo web y software.") {
  return `https://wa.me/${contactData.whatsapp}?text=${encodeURIComponent(message)}`;
}
