import { media, type Media } from "./media";

export type ProductLine = "rostro" | "cuerpo" | "aromas";

export type Product = {
  id: string;
  line: ProductLine;
  name: string;
  size: string;
  price: number;
  image: Media;
  placeholder?: boolean;
};

export const productLines: { id: ProductLine; label: string }[] = [
  { id: "rostro", label: "Rostro" },
  { id: "cuerpo", label: "Cuerpo" },
  { id: "aromas", label: "Aromas" },
];

/** ⚠️ Catálogo de maqueta. Se sustituirá por la carpeta de productos real. */
export const products: Product[] = [
  { id: "serum-iluminador", line: "rostro", name: "Sérum iluminador", size: "30 ml", price: 38, image: media.pSerum, placeholder: true },
  { id: "aceite-hierbas", line: "cuerpo", name: "Aceite corporal de hierbas", size: "100 ml", price: 24, image: media.pAceite, placeholder: true },
  { id: "crema-hidratante", line: "rostro", name: "Crema hidratante diaria", size: "50 ml", price: 32, image: media.pCrema, placeholder: true },
  { id: "bruma-almohada", line: "aromas", name: "Bruma de almohada", size: "100 ml", price: 18, image: media.pBruma, placeholder: true },
  { id: "kit-ritual-oro", line: "rostro", name: "Kit ritual oro", size: "3 piezas", price: 55, image: media.pKit, placeholder: true },
  { id: "jabon-avena", line: "cuerpo", name: "Pastilla de avena", size: "120 g", price: 9, image: media.pJabon, placeholder: true },
];
