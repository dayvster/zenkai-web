import { ImageSlider } from "./ImageSlider";

const themes = [
  { src: "/imgs/ayu-dark.webp", label: "Ayu Dark" },
  { src: "/imgs/dracula.webp", label: "Dracula" },
  { src: "/imgs/nord.webp", label: "Nord" },
  { src: "/imgs/catppuccin.webp", label: "Catppuccin" },
];

export const ThemeSlider = () => {
  return (
    <ImageSlider
      images={themes.map((t) => ({ src: t.src, alt: t.label, label: t.label }))}
      labelPosition="above"
      animation="blur"
      interval={5000}
    />
  );
};
