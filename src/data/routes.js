export const sections = ["home", "menu", "about", "reservations", "testimonials", "gallery", "contact"];

export const sectionPath = section => section === "home" ? "/" : "/" + section;

export function sectionForPath(pathname) {
  const name = pathname.replace(/^\/+|\/+$/g, "") || "home";
  return sections.includes(name) ? name : null;
}
