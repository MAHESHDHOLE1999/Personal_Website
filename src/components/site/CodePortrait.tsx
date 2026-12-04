import { useEffect, useRef } from "react";

const SOURCE =
  "SELECT*FROM projects WHERE shipped=1;Route::get('/qr/{id}',[PdfController::class,'show']);" +
  "app.use(express.json());const[user,setUser]=useState(null);db.pickups.find({status:'recycled'});" +
  "return response()->json($document);export default function App(){}Schema::create('documents');";

type Cell = { x: number; y: number; fill: string; bed: string; i: number };

/** Redraws the portrait out of code: every character takes its brightness from the photo beneath it. */
export default function CodePortrait() {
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
      // A dim block behind each character gives the face its tone; the type sits on top.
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
      const cols = Math.round(Math.max(64, Math.min(96, box.width / 6)));
      cw = cv.width / cols;
      ch = cw * 1.5;
      const rows = Math.floor(cv.height / ch);
      const small = document.createElement("canvas");
      small.width = cols;
      small.height = rows;
      const s = small.getContext("2d")!;
      s.imageSmoothingQuality = "high";
      s.drawImage(img, 0, 0, cols, rows);
      const px = s.getImageData(0, 0, cols, rows).data;
      g.font = `700 ${ch * 1.02}px ui-monospace, "Cascadia Mono", Consolas, monospace`;
      g.textBaseline = "top";
      cells = [];
      for (let y = 0; y < rows; y++)
        for (let x = 0; x < cols; x++) {
          const p = (y * cols + x) * 4;
          if (px[p + 3] < 90) continue;
          const l = (px[p] * 0.3 + px[p + 1] * 0.59 + px[p + 2] * 0.11) / 255;
          // A contrast curve that keeps the hair and beard dark but still legible as type.
          const v = Math.min(1, 0.26 + Math.pow(l * 1.3, 1.6));
          const d = 18 + Math.pow(Math.min(1, l * 1.25), 2.6) * 185;
          const c = { x: x * cw, y: y * ch, fill: `rgb(${255 * v} ${216 * v} ${196 * v})`, bed: `rgb(${d} ${d * 0.62} ${d * 0.5})`, i: y * cols + x };
          cells.push(c);
          glyph(c, c.i);
        }
    };

    img.onload = build;
    img.src = "/images/cutout-560.webp";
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
        const px = (e.clientX - box.left) * k;
        const py = (e.clientY - box.top) * k;
        for (const c of cells)
          if (Math.hypot(c.x - px, c.y - py) < 90 * k && Math.random() < 0.3) glyph(c, Math.floor(Math.random() * 999));
      });
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => {
      img.onload = null;
      ro.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", move);
    };
  }, []);

  return <canvas ref={canvas} className="portrait" />;
}
