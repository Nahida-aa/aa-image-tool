import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  ImageIcon,
  Label,
  PlusIcon,
  RotateCcwIcon,
  RotateCwIcon,
  TrashIcon,
} from "@aa/ui";
import { createFileRoute } from "@tanstack/solid-router";
import { createEffect, createSignal, Show } from "solid-js";

export const Route = createFileRoute("/")({
  component: Editor,
});

const MIN_SCALE = 0.1;
const MAX_SCALE = 4;
const STEP = 0.1;

function Editor() {
  const [image, setImage] = createSignal<HTMLImageElement | null>(null);
  const [fileName, setFileName] = createSignal("");
  const [scale, setScale] = createSignal(1);
  const [rotation, setRotation] = createSignal(0);
  const [dragging, setDragging] = createSignal(false);

  let canvasRef: HTMLCanvasElement | undefined;
  let fileInputRef: HTMLInputElement | undefined;
  let objectUrl: string | undefined;

  const clampScale = (value: number) => Math.min(MAX_SCALE, Math.max(MIN_SCALE, value));

  function loadFile(file: File | undefined) {
    if (!file?.type.startsWith("image/")) return;
    objectUrl && URL.revokeObjectURL(objectUrl);
    objectUrl = URL.createObjectURL(file);

    const img = new Image();
    img.onload = () => {
      setImage(img);
      setFileName(file.name);
      setScale(1);
      setRotation(0);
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
  }

  function clear() {
    if (objectUrl) URL.revokeObjectURL(objectUrl);
    objectUrl = undefined;
    setImage(null);
    setFileName("");
    reset();
  }

  function exportPng() {
    const canvas = canvasRef;
    if (!canvas) return;
    canvas.toBlob((blob) => {
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = `${fileName().replace(/\.[^.]+$/, "") || "image"}-edited.png`;
      anchor.click();
      URL.revokeObjectURL(url);
    }, "image/png");
  }

  createEffect(
    () => ({ img: image(), scale: scale(), rotation: rotation() }),
    ({ img, scale: zoom, rotation: angle }) => {
      const canvas = canvasRef;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const box = canvas.parentElement;
      const maxWidth = box ? box.clientWidth : 800;
      const maxHeight = box ? box.clientHeight : 600;
      const radians = ((angle % 360) * Math.PI) / 180;
      const cos = Math.abs(Math.cos(radians));
      const sin = Math.abs(Math.sin(radians));
      const baseWidth = img ? img.naturalWidth : 0;
      const baseHeight = img ? img.naturalHeight : 0;

      if (!img) {
        canvas.width = Math.max(1, maxWidth);
        canvas.height = Math.max(1, maxHeight);
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        return;
      }

      const rotatedWidth = baseWidth * cos + baseHeight * sin;
      const rotatedHeight = baseWidth * sin + baseHeight * cos;
      const fit = Math.min(maxWidth / rotatedWidth, maxHeight / rotatedHeight, 1);
      const drawScale = fit * zoom;

      const cssWidth = Math.max(1, Math.round(rotatedWidth * drawScale));
      const cssHeight = Math.max(1, Math.round(rotatedHeight * drawScale));
      const dpr = window.devicePixelRatio || 1;
      canvas.width = Math.round(cssWidth * dpr);
      canvas.height = Math.round(cssHeight * dpr);
      canvas.style.width = `${cssWidth}px`;
      canvas.style.height = `${cssHeight}px`;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, cssWidth, cssHeight);
      ctx.translate(cssWidth / 2, cssHeight / 2);
      ctx.rotate(radians);
      ctx.scale(drawScale, drawScale);
      ctx.drawImage(img, -baseWidth / 2, -baseHeight / 2);
    },
  );

  const scaleLabel = () => `${Math.round(scale() * 100)}%`;
  const rotationLabel = () => `${((rotation() % 360) + 360) % 360}°`;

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
              accept="image/*"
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
          </div>

          <div class="flex flex-col gap-2">
            <p class="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              导出
            </p>
            <Button disabled={!image()} onClick={exportPng}>
              导出 PNG
            </Button>
            <Button variant="ghost" disabled={!image()} onClick={clear}>
              <TrashIcon class="size-4" />
              清除
            </Button>
          </div>
        </div>
      </aside>

      <section
        aria-label="图片画布，可拖入图片"
        class="relative flex min-h-[50vh] flex-1 items-center justify-center overflow-auto p-4 lg:min-h-0"
        onDrop={onDrop}
        onDragOver={onDragOver}
        onDragLeave={onDragLeave}
      >
        <Show
          when={image()}
          fallback={
            <div class="flex flex-col items-center gap-4 text-center">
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
            ref={canvasRef}
            class="max-w-full rounded-[var(--card-radius)] border border-border bg-[repeating-conic-gradient(#8882_0%_25%,transparent_0%_50%)] bg-[length:16px_16px] shadow-card"
          />
        </Show>

        <Show when={dragging()}>
          <div class="pointer-events-none absolute inset-4 z-10 flex items-center justify-center rounded-[var(--card-radius)] border-2 border-dashed border-primary bg-primary/10 text-sm font-medium text-primary">
            松开以载入图片
          </div>
        </Show>
      </section>
    </div>
  );
}
