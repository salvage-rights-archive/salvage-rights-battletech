import { crc32 as nodeCrc32, inflateRawSync } from "node:zlib";
import { afterEach, describe, expect, it, vi } from "vitest";
import { crc32, packEntry, unpackOne, zipOf } from "./zip";

const text = (value: string) => new TextEncoder().encode(value);
const FILES = [["READ ME.txt", "Notes\r\n"], ["Kämpfer-mini.stl", "solid ".repeat(5000)], ["empty.stl", ""]] as const;
const make = async () => Buffer.from(await zipOf(await Promise.all(FILES.map(([name, body]) => packEntry(name, text(body)))), new Date(2026, 11, 27, 13, 5, 8)).arrayBuffer());

/** Reads a zip back from its list at the end, as an unzip tool does. */
function read(zip: Buffer): [string, string][] {
  const end = zip.length - 22;
  expect(zip.readUInt32LE(end)).toBe(0x06054b50);
  let at = zip.readUInt32LE(end + 16);
  expect(at + zip.readUInt32LE(end + 12)).toBe(end);
  return Array.from({ length: zip.readUInt16LE(end + 10) }, () => {
    expect(zip.readUInt32LE(at)).toBe(0x02014b50);
    const [method, packed, size, nameLength, offset] = [zip.readUInt16LE(at + 10), zip.readUInt32LE(at + 20), zip.readUInt32LE(at + 24), zip.readUInt16LE(at + 28), zip.readUInt32LE(at + 42)];
    const name = zip.toString("utf8", at + 46, at + 46 + nameLength);
    // The file's own head repeats the list's figures, from the version to the length of the name.
    expect(zip.readUInt32LE(offset)).toBe(0x04034b50);
    expect(zip.subarray(offset + 4, offset + 30)).toEqual(zip.subarray(at + 6, at + 32));
    const body = zip.subarray(offset + 30 + nameLength, offset + 30 + nameLength + packed);
    const plain = method === 8 ? inflateRawSync(body) : body;
    expect(plain.length).toBe(size);
    expect(nodeCrc32(plain)).toBe(zip.readUInt32LE(at + 16));
    at += 46 + nameLength;
    return [name, plain.toString("utf8")];
  });
}

afterEach(() => { vi.unstubAllGlobals(); });

describe("a zip made in the browser", () => {
  it("has the usual checksum", () => {
    expect(crc32(text("123456789"))).toBe(0xcbf43926);
  });

  it("gives every file back, packed", async () => {
    const zip = await make();
    expect(read(zip)).toEqual(FILES);
    expect(zip.length).toBeLessThan(2000);
  });

  it("stores the files where the browser cannot pack", async () => {
    vi.stubGlobal("CompressionStream", undefined);
    const zip = await make();
    expect(read(zip)).toEqual(FILES);
    expect(zip.length).toBeGreaterThan(30_000);
  });

  it("gives back the file of a zip with one in it, and refuses a damaged one", async () => {
    const plain = new TextEncoder().encode("solid mini ".repeat(50));
    const zip = new Uint8Array(await zipOf([await packEntry("a-mini.stl", plain)]).arrayBuffer());
    expect(await unpackOne(zip)).toEqual(plain);
    await expect(unpackOne(zip.slice(0, 60))).rejects.toThrow("Not a zip");
    await expect(unpackOne(new Uint8Array(4))).rejects.toThrow("Not a zip");
  });
});
