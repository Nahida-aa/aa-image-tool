/* ICO encoding for the image editor. Ported from the image tool in the
   neighbouring `tool` repo, kept typed: an ICO is a 6-byte header, one 16-byte
   directory entry per size, then the PNG bytes concatenated in entry order. */

export interface IcoImage {
  width: number;
  height: number;
  data: Uint8Array;
}

const HEADER_SIZE = 6;
const ENTRY_SIZE = 16;

export async function createIcoBlob(images: readonly IcoImage[]): Promise<Blob> {
  const dataOffset = HEADER_SIZE + ENTRY_SIZE * images.length;
  const totalSize =
    dataOffset + images.reduce((sum, image) => sum + image.data.length, 0);
  const buffer = new ArrayBuffer(totalSize);
  const view = new DataView(buffer);
  const bytes = new Uint8Array(buffer);

  view.setUint16(0, 0, true);
  view.setUint16(2, 1, true);
  view.setUint16(4, images.length, true);

  let offset = dataOffset;
  let position = HEADER_SIZE;
  for (const image of images) {
    // A dimension of 256 is encoded as 0 in a single byte.
    bytes[position] = image.width >= 256 ? 0 : image.width;
    bytes[position + 1] = image.height >= 256 ? 0 : image.height;
    bytes[position + 2] = 0;
    bytes[position + 3] = 0;
    view.setUint16(position + 4, 1, true);
    view.setUint16(position + 6, 32, true);
    view.setUint32(position + 8, image.data.length, true);
    view.setUint32(position + 12, offset, true);
    position += ENTRY_SIZE;
    offset += image.data.length;
  }

  position = dataOffset;
  for (const image of images) {
    bytes.set(image.data, position);
    position += image.data.length;
  }

  return new Blob([buffer], { type: "image/x-icon" });
}

export function getIcoSizes(targetSize: number): number[] {
  if (targetSize >= 256) return [16, 32, 48, 64, 128, 256];
  if (targetSize >= 128) return [16, 32, 48, 64, 128];
  if (targetSize >= 64) return [16, 32, 48, 64];
  if (targetSize >= 32) return [16, 32];
  return [16];
}

export function formatIcoSizes(size: number): string {
  return getIcoSizes(size).join(", ");
}

export function parseIcoSizes(data: Uint8Array): number[] {
  if (data.length < HEADER_SIZE) return [];
  const view = new DataView(data.buffer, data.byteOffset, data.byteLength);
  const sizeCount = view.getUint16(4, true);
  if (sizeCount === 0 || data.length < HEADER_SIZE + sizeCount * ENTRY_SIZE) {
    return [];
  }

  const sizes: number[] = [];
  for (let index = 0; index < sizeCount; index++) {
    const position = HEADER_SIZE + index * ENTRY_SIZE;
    const width = data[position] === 0 ? 256 : data[position];
    sizes.push(width);
  }
  return sizes;
}

export async function renderToPngData(
  source: CanvasImageSource,
  width: number,
  height: number,
): Promise<Uint8Array> {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas 2D context unavailable");
  ctx.drawImage(source, 0, 0, width, height);

  const blob = await new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(
      (result) => (result ? resolve(result) : reject(new Error("Failed to encode PNG"))),
      "image/png",
    );
  });
  return new Uint8Array(await blob.arrayBuffer());
}
