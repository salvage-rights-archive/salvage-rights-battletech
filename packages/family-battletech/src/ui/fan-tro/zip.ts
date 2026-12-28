// A zip file made in the browser, with what the browser already has: no library. Enough for a few hundred files under 4 GB in all (no zip64).

const CRC = Uint32Array.from({ length: 256 }, (_, n) => {
  let c = n;
  for (let bit = 0; bit < 8; bit++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  return c;
});
export function crc32(bytes: Uint8Array): number {
  let c = 0xffffffff;
  for (const byte of bytes) c = (CRC[(c ^ byte) & 0xff] ?? 0) ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

interface ZipEntry {
  readonly name: Uint8Array;
  readonly crc: number;
  /** Its size before packing. */
  readonly size: number;
  readonly deflated: boolean;
  readonly body: Blob;
}

/** One file, packed; stored as it is in a browser that cannot pack. */
export async function packEntry(name: string, bytes: Uint8Array<ArrayBuffer>): Promise<ZipEntry> {
  const plain = new Blob([bytes]);
  const entry = { name: new TextEncoder().encode(name), crc: crc32(bytes), size: bytes.length };
  if (typeof CompressionStream !== "function") return { ...entry, deflated: false, body: plain };
  const body = await new Response(plain.stream().pipeThrough(new CompressionStream("deflate-raw"))).blob();
  return { ...entry, deflated: true, body };
}

const LOCAL = 0x04034b50;
const CENTRAL = 0x02014b50;
const END = 0x06054b50;
/** Version 2.0 reads deflated files; bit 11 says that the names are UTF-8. */
const VERSION = 20;
const UTF8 = 0x0800;

/** Little-endian numbers, each with its width in bytes. */
function numbers(...fields: readonly (readonly [value: number, width: 2 | 4])[]): Uint8Array<ArrayBuffer> {
  const out = new Uint8Array(fields.reduce((sum, [, width]) => sum + width, 0));
  const view = new DataView(out.buffer);
  let at = 0;
  for (const [value, width] of fields) {
    if (width === 2) view.setUint16(at, value, true);
    else view.setUint32(at, value, true);
    at += width;
  }
  return out;
}

/** The files as one zip, in the order given. */
export function zipOf(entries: readonly ZipEntry[], now = new Date()): Blob {
  const time = (now.getHours() << 11) | (now.getMinutes() << 5) | (now.getSeconds() >> 1);
  const date = ((now.getFullYear() - 1980) << 9) | ((now.getMonth() + 1) << 5) | now.getDate();
  const files: BlobPart[] = [];
  const list: BlobPart[] = [];
  let offset = 0;
  let listed = 0;
  for (const { name, crc, size, deflated, body } of entries) {
    const shared = [[VERSION, 2], [UTF8, 2], [deflated ? 8 : 0, 2], [time, 2], [date, 2], [crc, 4], [body.size, 4], [size, 4], [name.length, 2], [0, 2]] as const;
    const head = numbers([LOCAL, 4], ...shared);
    const row = numbers([CENTRAL, 4], [VERSION, 2], ...shared, [0, 2], [0, 2], [0, 2], [0, 4], [offset, 4]);
    files.push(head, name.slice(), body);
    list.push(row, name.slice());
    offset += head.length + name.length + body.size;
    listed += row.length + name.length;
  }
  const end = numbers([END, 4], [0, 2], [0, 2], [entries.length, 2], [entries.length, 2], [listed, 4], [offset, 4], [0, 2]);
  return new Blob([...files, ...list, end], { type: "application/zip" });
}

/** The first file in a zip, unpacked; for the print files that are published in a zip of their own. */
export async function unpackOne(zip: Uint8Array<ArrayBuffer>): Promise<Uint8Array<ArrayBuffer>> {
  const view = new DataView(zip.buffer, zip.byteOffset, zip.byteLength);
  const row = zip.length < 22 ? -1 : view.getUint32(zip.length - 6, true);
  if (row < 0 || row + 46 > zip.length || view.getUint32(row, true) !== CENTRAL) throw new Error("Not a zip this can read");
  const method = view.getUint16(row + 10, true);
  const start = view.getUint32(row + 42, true);
  const body = start + 30 + view.getUint16(start + 26, true) + view.getUint16(start + 28, true);
  const packed = zip.slice(body, body + view.getUint32(row + 20, true));
  const bytes = method === 0 ? packed : new Uint8Array(await new Response(new Blob([packed]).stream().pipeThrough(new DecompressionStream("deflate-raw"))).arrayBuffer());
  if (crc32(bytes) !== view.getUint32(row + 16, true)) throw new Error("The file in the zip is damaged");
  return bytes;
}
