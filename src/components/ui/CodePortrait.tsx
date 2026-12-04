import { useEffect, useRef } from "react";

const SOURCE =
  "export default function Portal(){const{t}=useTranslation();return<Layout dir={dir}>}" +
  "app.use(express.json());router.post('/bookings',authenticate,createBooking);" +
  "Route::get('/qr/{id}',[PdfController::class,'show']);SELECT*FROM projects WHERE shipped=1;" +
  "const items=await Item.find({status:'Available'});res.json({success:true,data});";

type Cell = { x: number; y: number; fill: string; bed: string; i: number };

/**
 * Redraws a portrait out of code: every character takes its brightness from the photo beneath it.
 * Only used once an approved portrait is configured in src/data/site.ts.
 */
export default function CodePortrait({ src }: { src: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = canvas.current!;
    const g = cv.getContext("2d")!;
    const img = new Image();
    let cells: Cell[] = [];
    let cw = 0;
    let ch = 0;
    let raf = 0;

    const glyph = (c: Cell, at: number) => {
      g.fillStyle = c.bed;
      g.fillRect(Math.floor(c.x), Math.floor(c.y), Math.ceil(cw), Math.ceil(ch));
      g.fillStyle = c.fill;
      g.fillText(SOURCE[at % SOURCE.length], c.x, c.y);
    };

    const build = () => {
      const box = cv.getBoundingClientRect();
      if (box.width < 40 || box.height < 40 || !img.naturalWidth) return;
      const dpr = Math.min(devicePixelRatio, 2);
      cv.width = Math.round(box.width * dpr);
      cv.height = Math.round(box.height * dpr);
      const cols = Math.round(Math.max(56, Math.min(90, box.width / 6)));
      cw = cv.width / cols;
      ch = cw * 1.5;
      const rows = Math.floor(cv.height / ch);
      const small = document.createElement("canvas");
      small.width = cols;
      small.height = rows;
      const s = small.getContext("2d")!;
      s.imageSmoothingQuality = "high";
      // Cover-fit the photo, like object-fit: cover on the front layer.
      const k = Math.max(cols / img.naturalWidth, rows / img.naturalHeight);
      const w = img.naturalWidth * k;
      const h = img.naturalHeight * k;
      s.drawImage(img, (cols - w) / 2, (rows - h) / 2, w, h);
      const px = s.getImageData(0, 0, cols, rows).data;
      g.font = `600 ${ch * 1.02}px ui-monospace, "Cascadia Mono", Consolas, monospace`;
      g.textBaseline = "top";
      cells = [];
      for (let y = 0; y < rows; y++)
        for (let x = 0; x < cols; x++) {
          const p = (y * cols + x) * 4;
          if (px[p + 3] < 90) continue;
          const l = (px[p] * 0.3 + px[p + 1] * 0.59 + px[p + 2] * 0.11) / 255;
          const v = Math.min(1, 0.22 + Math.pow(l * 1.3, 1.6));
          const d = 10 + Math.pow(Math.min(1, l * 1.25), 2.6) * 60;
          const c = {
            x: x * cw,
            y: y * ch,
            fill: `rgb(${182 * v} ${243 * v} ${107 * v})`,
            bed: `rgb(${d * 0.6} ${d * 0.75} ${d * 0.6})`,
            i: y * cols + x,
          };
          cells.push(c);
          glyph(c, c.i);
        }
    };

    img.onload = build;
    img.src = src;
    const ro = new ResizeObserver(build);
    ro.observe(cv);

    // Characters rewrite themselves around the pointer, and only there.
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const move = (e: PointerEvent) => {
      if (still || raf || scrollY > innerHeight) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const box = cv.getBoundingClientRect();
        const k = cv.width / box.width;
        const x = (e.clientX - box.left) * k;
        const y = (e.clientY - box.top) * k;
        for (const c of cells)
          if (Math.hypot(c.x - x, c.y - y) < 80 * k && Math.random() < 0.3) glyph(c, Math.floor(Math.random() * 999));
      });
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => {
      img.onload = null;
      ro.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", move);
    };
  }, [src]);

  return <canvas ref={canvas} className="absolute inset-0 h-full w-full" />;
}
