import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Dialog,
  DialogBackdrop,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
  ImageIcon,
  Input,
  Label,
  PlusIcon,
  RotateCcwIcon,
  RotateCwIcon,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  TrashIcon,
} from "@aa/ui";
import { createFileRoute } from "@tanstack/solid-router";
import { createEffect, createSignal, onCleanup, Show } from "solid-js";
import {
  createIcoBlob,
  formatIcoSizes,
  getIcoSizes,
  parseIcoSizes,
  renderToPngData,
} from "../lib/ico";

export const Route = createFileRoute("/")({
  component: Editor,
});

const MIN_SCALE = 0.1;
const MAX_SCALE = 4;
const STEP = 0.1;

type ExportFormat = "image/webp" | "image/jpeg" | "image/png" | "image/x-icon";

interface ExportOptions {
  width: number;
  height: number;
  format: ExportFormat;
  quality: number;
}

function formatSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function formatExtension(format: ExportFormat): string {
  if (format === "image/x-icon") return "ico";
  return format.split("/")[1];
}

function clampScale(value: number) {
  return Math.min(MAX_SCALE, Math.max(MIN_SCALE, value));
}

function clampPositive(value: number, fallback: number) {
  return Number.isFinite(value) && value > 0 ? Math.round(value) : fallback;
}

interface DrawParams {
  img: HTMLImageElement;
  target: HTMLCanvasElement;
  width: number;
  height: number;
  dpr: number;
  radians: number;
  cornerRadius: number;
  drawScale: number;
  offsetX: number;
  offsetY: number;
}

// Rounded-rectangle clip with arcTo. Coordinates are in target (CSS) space,
// before any translate/rotate/scale, so the corner follows the drawn bounds.
function clipRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  radius: number,
) {
  const r = Math.min(radius, w / 2, h / 2);
  if (r <= 0) return;
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.arcTo(x + w, y, x + w, y + r, r);
  ctx.arcTo(x + w, y + h, x + w - r, y + h, r);
  ctx.arcTo(x, y + h, x, y + h - r, r);
  ctx.arcTo(x, y, x + r, y, r);
  ctx.closePath();
  ctx.clip();
}

function rotatedBounds(img: HTMLImageElement, radians: number) {
  const cos = Math.abs(Math.cos(radians));
  const sin = Math.abs(Math.sin(radians));
  return {
    width: img.naturalWidth * cos + img.naturalHeight * sin,
    height: img.naturalWidth * sin + img.naturalHeight * cos,
  };
}

function drawImageTo(params: DrawParams) {
  const {
    img,
    target,
    width,
    height,
    dpr,
    radians,
    cornerRadius,
    drawScale,
    offsetX,
    offsetY,
  } = params;
  target.width = Math.max(1, Math.round(width * dpr));
  target.height = Math.max(1, Math.round(height * dpr));
  const ctx = target.getContext("2d");
  if (!ctx) return;

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, width, height);

  const bounds = rotatedBounds(img, radians);
  const destW = bounds.width * drawScale;
  const destH = bounds.height * drawScale;
  clipRoundedRect(
    ctx,
    width / 2 + offsetX - destW / 2,
    height / 2 + offsetY - destH / 2,
    destW,
    destH,
    cornerRadius * drawScale,
  );

  ctx.translate(width / 2 + offsetX, height / 2 + offsetY);
  ctx.rotate(radians);
  ctx.scale(drawScale, drawScale);
  ctx.drawImage(img, -img.naturalWidth / 2, -img.naturalHeight / 2);
}

function Editor() {
  const [image, setImage] = createSignal<HTMLImageElement | null>(null);
  const [fileName, setFileName] = createSignal("");
  const [fileSize, setFileSize] = createSignal(0);
  const [sourceFormat, setSourceFormat] = createSignal("");
  const [sourceIcoSizes, setSourceIcoSizes] = createSignal<number[]>([]);
  const [scale, setScale] = createSignal(1);
  const [rotation, setRotation] = createSignal(0);
  const [cornerRadius, setCornerRadius] = createSignal(0);
  const [pan, setPan] = createSignal({ x: 0, y: 0 });
  const [resizeTick, setResizeTick] = createSignal(0);
  const [canvasEl, setCanvasEl] = createSignal<HTMLCanvasElement | null>(null);
  const [dragging, setDragging] = createSignal(false);

  // Export dialog state. Dimensions default to the source image and are reset
  // whenever a new file is loaded or the editor is cleared.
  const [exportOpen, setExportOpen] = createSignal(false);
  const [exportWidth, setExportWidth] = createSignal(0);
  const [exportHeight, setExportHeight] = createSignal(0);
  const [exportFormat, setExportFormat] = createSignal<ExportFormat>("image/png");
  const [quality, setQuality] = createSignal(1);
  const [exporting, setExporting] = createSignal(false);

  let canvasRef: HTMLCanvasElement | undefined;
  let fileInputRef: HTMLInputElement | undefined;
  let viewportBoxRef: HTMLDivElement | undefined;
  let objectUrl: string | undefined;

  const currentViewport = () => ({
    w: viewportBoxRef?.clientWidth ?? 0,
    h: viewportBoxRef?.clientHeight ?? 0,
  });

  // No signals are read here, so this runs once after the DOM is in place.
  createEffect(
    () => viewportBoxRef,
    (box) => {
      if (!box) return;
      const observer = new ResizeObserver(() => setResizeTick((value) => value + 1));
      observer.observe(box);
      onCleanup(() => observer.disconnect());
    },
  );

  function resetExport(img: HTMLImageElement | null = image()) {
    setExportWidth(img ? img.naturalWidth : 0);
    setExportHeight(img ? img.naturalHeight : 0);
    setExportFormat("image/png");
    setQuality(1);
  }

  function loadFile(file: File | undefined) {
    if (!file?.type.startsWith("image/") && !file?.name.toLowerCase().endsWith(".ico")) {
      return;
    }

    objectUrl && URL.revokeObjectURL(objectUrl);
    objectUrl = URL.createObjectURL(file);

    const isIco =
      file.type === "image/x-icon" || file.name.toLowerCase().endsWith(".ico");

    const img = new Image();
    img.onload = () => {
      setImage(img);
      setFileName(file.name);
      setFileSize(file.size);
      setSourceFormat(isIco ? "image/x-icon" : file.type || "image/png");
      setScale(1);
      setRotation(0);
      setPan({ x: 0, y: 0 });
      resetExport(img);
      if (isIco) {
        file
          .arrayBuffer()
          .then((buffer) => setSourceIcoSizes(parseIcoSizes(new Uint8Array(buffer))))
          .catch(() => setSourceIcoSizes([]));
      } else {
        setSourceIcoSizes([]);
      }
    };
    img.src = objectUrl;
  }

  function onFileChange(event: Event) {
    const input = event.currentTarget as HTMLInputElement;
    loadFile(input.files?.[0]);
    input.value = "";
  }

  function onDrop(event: DragEvent) {
    event.preventDefault();
    setDragging(false);
    loadFile(event.dataTransfer?.files[0]);
  }

  function onDragOver(event: DragEvent) {
    event.preventDefault();
    setDragging(true);
  }

  function onDragLeave(event: DragEvent) {
    event.preventDefault();
    setDragging(false);
  }

  function reset() {
    setScale(1);
    setRotation(0);
    setCornerRadius(0);
    setPan({ x: 0, y: 0 });
  }

  function clear() {
    objectUrl && URL.revokeObjectURL(objectUrl);
    objectUrl = undefined;
    setImage(null);
    setFileName("");
    setFileSize(0);
    setSourceFormat("");
    setSourceIcoSizes([]);
    reset();
    resetExport();
  }

  function download(blob: Blob, extension: string, suffix: string) {
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    const base = fileName().replace(/\.[^.]+$/, "") || "image";
    anchor.download = `${base}${suffix}.${extension}`;
    anchor.click();
    URL.revokeObjectURL(url);
  }

  // Export from the full image, not the viewport: rotation and corner radius
  // are applied to an offscreen canvas at the requested output resolution.
  function renderForExport(img: HTMLImageElement, options: ExportOptions) {
    const canvas = document.createElement("canvas");
    const radians = ((rotation() % 360) * Math.PI) / 180;
    const bounds = rotatedBounds(img, radians);
    const drawScale = Math.min(
      options.width / bounds.width,
      options.height / bounds.height,
    );
    drawImageTo({
      img,
      target: canvas,
      width: options.width,
      height: options.height,
      dpr: 1,
      radians,
      cornerRadius: cornerRadius(),
      drawScale,
      offsetX: 0,
      offsetY: 0,
    });
    return canvas;
  }

  async function exportImage() {
    const img = image();
    if (!img || exporting()) return;

    setExporting(true);
    try {
      const options: ExportOptions = {
        width: clampPositive(exportWidth(), img.naturalWidth),
        height: clampPositive(exportHeight(), img.naturalHeight),
        format: exportFormat(),
        quality: Math.min(1, Math.max(0, quality())),
      };
      const suffix = cornerRadius() > 0 ? "-cropped" : "";
      const output = renderForExport(img, options);

      if (options.format === "image/x-icon") {
        const targetSize = Math.min(options.width, options.height);
        const sizes = getIcoSizes(targetSize);
        const images = await Promise.all(
          sizes.map(async (size) => ({
            width: size,
            height: size,
            data: await renderToPngData(output, size, size),
          })),
        );
        download(await createIcoBlob(images), "ico", suffix);
      } else {
        const blob = await new Promise<Blob>((resolve, reject) => {
          output.toBlob(
            (result) =>
              result ? resolve(result) : reject(new Error("Failed to encode image")),
            options.format,
            options.quality,
          );
        });
        download(blob, formatExtension(options.format), suffix);
      }
      setExportOpen(false);
    } catch (error) {
      console.error("Export failed", error);
    } finally {
      setExporting(false);
    }
  }

  const fitFor = (img: HTMLImageElement, angle: number, vp: { w: number; h: number }) => {
    if (vp.w <= 0 || vp.h <= 0) return 0;
    const bounds = rotatedBounds(img, ((angle % 360) * Math.PI) / 180);
    return Math.min(vp.w / bounds.width, vp.h / bounds.height, 1);
  };

  createEffect(
    () => ({
      img: image(),
      zoom: scale(),
      angle: rotation(),
      corner: cornerRadius(),
      pan: pan(),
      tick: resizeTick(),
      canvas: canvasEl(),
    }),
    ({ img, zoom, angle, corner, pan: offset, canvas }) => {
      const vp = currentViewport();
      if (!canvas || vp.w <= 0 || vp.h <= 0) return;
      const dpr = window.devicePixelRatio || 1;
      const radians = ((angle % 360) * Math.PI) / 180;

      if (!img) {
        canvas.width = Math.max(1, Math.round(vp.w * dpr));
        canvas.height = Math.max(1, Math.round(vp.h * dpr));
        const ctx = canvas.getContext("2d");
        if (ctx) {
          ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
          ctx.clearRect(0, 0, vp.w, vp.h);
        }
        return;
      }

      drawImageTo({
        img,
        target: canvas,
        width: vp.w,
        height: vp.h,
        dpr,
        radians,
        cornerRadius: corner,
        drawScale: fitFor(img, angle, vp) * zoom,
        offsetX: offset.x,
        offsetY: offset.y,
      });
    },
  );

  let panDrag: {
    id: number;
    startX: number;
    startY: number;
    originX: number;
    originY: number;
  } | null = null;

  function onPointerDown(event: PointerEvent) {
    if (!image()) return;
    const current = pan();
    panDrag = {
      id: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      originX: current.x,
      originY: current.y,
    };
    canvasRef?.setPointerCapture(event.pointerId);
  }

  function onPointerMove(event: PointerEvent) {
    if (!panDrag || panDrag.id !== event.pointerId) return;
    setPan({
      x: panDrag.originX + (event.clientX - panDrag.startX),
      y: panDrag.originY + (event.clientY - panDrag.startY),
    });
  }

  function onPointerUp(event: PointerEvent) {
    if (panDrag?.id !== event.pointerId) return;
    panDrag = null;
    canvasRef?.releasePointerCapture(event.pointerId);
  }

  function onWheel(event: WheelEvent) {
    const img = image();
    const vp = currentViewport();
    if (!img || !canvasRef || vp.w <= 0 || vp.h <= 0) return;
    event.preventDefault();

    const rect = canvasRef.getBoundingClientRect();
    const cx = event.clientX - rect.left;
    const cy = event.clientY - rect.top;
    const currentZoom = scale();
    const newZoom = clampScale(currentZoom * Math.exp(-event.deltaY * 0.0015));
    const ratio = newZoom / currentZoom;
    const prev = pan();
    setPan({
      x: cx - vp.w / 2 - (cx - vp.w / 2 - prev.x) * ratio,
      y: cy - vp.h / 2 - (cy - vp.h / 2 - prev.y) * ratio,
    });
    setScale(newZoom);
  }

  const scaleLabel = () => `${Math.round(scale() * 100)}%`;
  const rotationLabel = () => `${((rotation() % 360) + 360) % 360}°`;
  const maxCornerRadius = () => {
    const img = image();
    return img ? Math.floor(Math.min(img.naturalWidth, img.naturalHeight) / 2) : 0;
  };
  const icoDimensionsLabel = () =>
    formatIcoSizes(Math.min(exportWidth(), exportHeight()));
  const qualityEnabled = () =>
    exportFormat() === "image/jpeg" || exportFormat() === "image/webp";

  return (
    <div class="flex h-[calc(dvh-3.5rem)] flex-col lg:flex-row">
      <aside class="w-full shrink-0 border-b border-border bg-card/40 p-5 lg:w-72 lg:border-b-0 lg:border-r">
        <div class="flex flex-col gap-5">
          <div class="flex flex-col gap-2">
            <p class="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              文件
            </p>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*,.ico"
              class="hidden"
              onChange={onFileChange}
            />
            <Button
              variant="outline"
              onClick={() => fileInputRef?.click()}
              class="justify-start"
            >
              <PlusIcon class="size-4" />
              选择图片
            </Button>
            <Show when={image()}>
              <p class="truncate text-xs text-muted-foreground" title={fileName()}>
                {fileName()}
              </p>
            </Show>
          </div>

          <div class="flex flex-col gap-3">
            <p class="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              调整
            </p>
            <div class="flex flex-col gap-1.5">
              <Label for="scale">缩放 · {scaleLabel()}</Label>
              <input
                id="scale"
                type="range"
                min={MIN_SCALE}
                max={MAX_SCALE}
                step={STEP}
                value={scale()}
                disabled={!image()}
                onInput={(event) =>
                  setScale(clampScale(event.currentTarget.valueAsNumber))
                }
                class="w-full accent-[var(--primary)] disabled:opacity-50"
              />
            </div>
            <div class="flex gap-2">
              <Button
                variant="outline"
                size="icon"
                disabled={!image()}
                onClick={() => setRotation((value) => value - 90)}
                aria-label="向左旋转 90 度"
              >
                <RotateCcwIcon class="size-4" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                disabled={!image()}
                onClick={() => setRotation((value) => value + 90)}
                aria-label="向右旋转 90 度"
              >
                <RotateCwIcon class="size-4" />
              </Button>
              <Button variant="ghost" disabled={!image()} onClick={reset}>
                <RotateCcwIcon class="size-4" />
                重置
              </Button>
            </div>
            <p class="text-xs text-muted-foreground">旋转 · {rotationLabel()}</p>
            <div class="flex flex-col gap-1.5">
              <Label for="corner-radius">圆角 · {cornerRadius()} px</Label>
              <Input
                id="corner-radius"
                type="number"
                min={0}
                max={maxCornerRadius()}
                defaultValue={String(cornerRadius())}
                disabled={!image()}
                onValueChange={(next) => {
                  const value = Number(next);
                  setCornerRadius(
                    Number.isFinite(value)
                      ? Math.max(0, Math.min(maxCornerRadius(), Math.round(value)))
                      : 0,
                  );
                }}
              />
              <p class="text-xs text-muted-foreground">
                最大 {maxCornerRadius()} px，画布实时预览
              </p>
            </div>
          </div>

          <div class="flex flex-col gap-2">
            <p class="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              导出
            </p>
            <Dialog open={exportOpen()} onOpenChange={setExportOpen}>
              <DialogTrigger
                disabled={!image()}
                class="w-full justify-center disabled:pointer-events-none disabled:opacity-50"
              >
                导出
              </DialogTrigger>
              <DialogBackdrop />
              <DialogContent>
                <DialogTitle>导出图片</DialogTitle>
                <DialogDescription>
                  设置输出尺寸、格式与压缩比；缩放、旋转与圆角已在画布上生效。
                </DialogDescription>
                <div class="flex flex-col gap-4">
                  <div class="grid grid-cols-2 gap-3">
                    <div class="flex flex-col gap-1.5">
                      <Label for="export-width">宽度 (px)</Label>
                      <Input
                        id="export-width"
                        type="number"
                        min={1}
                        defaultValue={String(exportWidth())}
                        onValueChange={(next) =>
                          setExportWidth(Number.isFinite(Number(next)) ? Number(next) : 0)
                        }
                      />
                    </div>
                    <div class="flex flex-col gap-1.5">
                      <Label for="export-height">高度 (px)</Label>
                      <Input
                        id="export-height"
                        type="number"
                        min={1}
                        defaultValue={String(exportHeight())}
                        onValueChange={(next) =>
                          setExportHeight(
                            Number.isFinite(Number(next)) ? Number(next) : 0,
                          )
                        }
                      />
                    </div>
                  </div>

                  <div class="flex flex-col gap-1.5">
                    <Label>格式</Label>
                    <Select
                      value={exportFormat()}
                      onValueChange={(value) => {
                        if (value) setExportFormat(value as ExportFormat);
                      }}
                    >
                      <SelectTrigger aria-label="导出格式">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="image/png">PNG</SelectItem>
                        <SelectItem value="image/jpeg">JPEG</SelectItem>
                        <SelectItem value="image/webp">WebP</SelectItem>
                        <SelectItem value="image/x-icon">ICO（多尺寸）</SelectItem>
                      </SelectContent>
                    </Select>
                    <Show when={exportFormat() === "image/x-icon"}>
                      <p class="text-xs text-muted-foreground">
                        将包含尺寸：{icoDimensionsLabel()} px
                      </p>
                    </Show>
                  </div>

                  <div class="flex flex-col gap-1.5">
                    <Label for="export-quality">
                      压缩比 · {Math.round(quality() * 100)}%
                    </Label>
                    <input
                      id="export-quality"
                      type="range"
                      min={0}
                      max={1}
                      step={0.01}
                      value={quality()}
                      disabled={!qualityEnabled()}
                      onInput={(event) => setQuality(event.currentTarget.valueAsNumber)}
                      class="w-full accent-[var(--primary)] disabled:opacity-50"
                    />
                    <Show
                      when={qualityEnabled()}
                      fallback={
                        <p class="text-xs text-muted-foreground">仅 JPEG / WebP 有效</p>
                      }
                    >
                      <p class="text-xs text-muted-foreground">
                        越高画质越好、文件越大；1 为最高质量。
                      </p>
                    </Show>
                  </div>

                  <div class="flex justify-end gap-2">
                    <DialogClose>取消</DialogClose>
                    <Button disabled={exporting()} onClick={exportImage}>
                      {exporting() ? "导出中…" : "导出"}
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
            <Button variant="ghost" disabled={!image()} onClick={clear}>
              <TrashIcon class="size-4" />
              清除
            </Button>
          </div>
        </div>
      </aside>

      <section
        aria-label="图片画布，可拖入图片"
        class="relative flex min-h-[50vh] flex-1 flex-col overflow-hidden p-4 lg:min-h-0"
        onDrop={onDrop}
        onDragOver={onDragOver}
        onDragLeave={onDragLeave}
      >
        <Show when={image()}>
          <div class="mb-3 flex flex-wrap items-center gap-x-4 gap-y-1 self-start rounded-[var(--control-radius)] border border-border bg-card/60 px-3 py-2 text-xs text-muted-foreground">
            <span class="font-medium text-foreground">{fileName()}</span>
            <span>
              原始：{image()?.naturalWidth}×{image()?.naturalHeight}
            </span>
            <span>{sourceFormat()}</span>
            <span>{formatSize(fileSize())}</span>
            <Show when={sourceIcoSizes().length > 0}>
              <span>包含尺寸：{sourceIcoSizes().join(", ")} px</span>
            </Show>
          </div>
        </Show>

        <div ref={viewportBoxRef} class="relative min-h-0 w-full flex-1">
          <Show
            when={image()}
            fallback={
              <div class="flex h-full flex-col items-center justify-center gap-4 text-center">
                <Card class="w-full max-w-sm">
                  <CardHeader>
                    <CardTitle class="flex items-center gap-2">
                      <ImageIcon class="size-5" />
                      开始编辑
                    </CardTitle>
                    <CardDescription>选择一张图片，或直接拖放到这里。</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button
                      variant="outline"
                      onClick={() => fileInputRef?.click()}
                      class="w-full"
                    >
                      <PlusIcon class="size-4" />
                      选择图片
                    </Button>
                  </CardContent>
                </Card>
              </div>
            }
          >
            <canvas
              ref={(el) => {
                canvasRef = el;
                setCanvasEl(el);
              }}
              class="absolute inset-0 size-full cursor-grab touch-none border border-border bg-[repeating-conic-gradient(#8882_0%_25%,transparent_0%_50%)] bg-[length:16px_16px] shadow-card active:cursor-grabbing"
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={onPointerUp}
              onPointerCancel={onPointerUp}
              onWheel={onWheel}
            />
          </Show>
        </div>

        <Show when={dragging()}>
          <div class="pointer-events-none absolute inset-4 z-10 flex items-center justify-center rounded-[var(--card-radius)] border-2 border-dashed border-primary bg-primary/10 text-sm font-medium text-primary">
            松开以载入图片
          </div>
        </Show>
      </section>
    </div>
  );
}
