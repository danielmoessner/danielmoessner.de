import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { createCanvas, GlobalFonts, loadImage } from "@napi-rs/canvas";
import type { APIRoute } from "astro";
import { previews, type Preview } from "../../content/previews";
import { projects } from "../../content/projects";

const font = createRequire(import.meta.url).resolve(
  "@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2",
);
GlobalFonts.register(readFileSync(font), "JetBrains");

export function getStaticPaths() {
  return Object.entries(previews).map(([slug, preview]) => ({
    params: { slug },
    props: { preview },
  }));
}

export const GET: APIRoute<{ preview: Preview }> = async ({ params, props }) => {
  const { title, label, image } = props.preview;
  const canvas = createCanvas(1200, 630);
  const ctx = canvas.getContext("2d");
  const ink = "#101010";
  const orange = "#ff5b16";
  const paper = "#fafaf9";

  function rect(color: string, x: number, y: number, w: number, h: number) {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, w, h);
  }

  function heading(x: number, center: number, width: number) {
    const words = title.replace(" - ", " ").split(" ");
    const longest = Math.max(...words.map((word) => word.length));
    // JetBrains Mono advances 0.6 em per character. Leave room for the orange stop.
    const size = Math.min(68, Math.floor(width / (longest * 0.6 + 0.35)));
    ctx.font = `bold ${size}px JetBrains`;
    const lines = [words[0]];
    for (const word of words.slice(1)) {
      const line = `${lines.at(-1)} ${word}`;
      if (ctx.measureText(line).width + size * 0.35 < width) {
        lines[lines.length - 1] = line;
      } else {
        lines.push(word);
      }
    }
    const step = Math.round(size * 1.1);
    const y = Math.round(center - (lines.length * step + 48) / 2);
    rect(orange, x, y, 21, 21);
    ctx.fillStyle = ink;
    ctx.font = "500 28px JetBrains";
    ctx.fillText(label, x + 36, y + 20);
    ctx.font = `bold ${size}px JetBrains`;
    const top = y + 51 + size;
    lines.forEach((line, i) => ctx.fillText(line, x, top + i * step));
    const last = lines.at(-1)!;
    if (!/[.!?]$/.test(last)) {
      const dot = Math.round(size * 0.18);
      const end = Math.round(ctx.measureText(last).width);
      rect(orange, x + end + 4, top + (lines.length - 1) * step - dot, dot, dot);
    }
  }

  async function frame(src: string, x: number, y: number, w: number, h: number, browser = false) {
    const image = await loadImage("public" + src);
    // Fit wide illustrations without clipping them or leaving space below the image.
    if (browser) {
      const height = Math.min(h, Math.round((image.height * w) / image.width) + 42);
      y += Math.round((h - height) / 2);
      h = height;
    }
    rect(ink, x + 9, y + 9, w, h);
    rect(ink, x - 3, y - 3, w + 6, h + 6);
    if (browser) {
      rect(paper, x, y, w, 39);
      for (const i of [0, 1, 2]) rect(i ? ink : orange, x + 15 + i * 22, y + 14, 11, 11);
      y += 42;
      h -= 42;
    }
    const crop = Math.min(image.height, (image.width * h) / w);
    const start = browser ? 0 : (image.height - crop) / 2;
    ctx.drawImage(image, 0, start, image.width, crop, x, y, w, h);
  }

  rect(paper, 0, 0, canvas.width, canvas.height);
  for (let x = 0; x < canvas.width; x += 42) rect("#e7e7e5", x, 0, 1, canvas.height);
  for (let y = 0; y < canvas.height; y += 42) rect("#e7e7e5", 0, y, canvas.width, 1);
  const fade = ctx.createLinearGradient(280, 0, 1070, 0);
  fade.addColorStop(0, paper);
  fade.addColorStop(1, "rgba(250,250,249,0)");
  ctx.fillStyle = fade;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  if (params.slug === "projekte") {
    heading(88, 172, 490);
    const covers = projects.flatMap((project) => (project.cover ? [project.cover.image] : []));
    const slots = [
      [616, 44],
      [55, 330],
      [616, 330],
    ];
    for (const [i, [x, y]] of slots.entries()) await frame(covers[i], x, y, 520, 250);
  } else if (image) {
    heading(65, 315, 468);
    await frame(image, 573, 101, 565, 420, true);
  } else if (params.slug === "cv") {
    heading(77, 315, 620);
    ctx.drawImage(await loadImage("public/images/daniel-moessner.png"), 655, 95, 535, 535);
  } else {
    heading(78, 315, 685);
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(await loadImage("public/favicon.svg"), 813, 155, 320, 320);
  }
  return new Response(new Uint8Array(await canvas.encode("jpeg", 92)), {
    headers: { "Content-Type": "image/jpeg" },
  });
};
