import { mkdir, writeFile } from "node:fs/promises";
import { dirname } from "node:path";
import { pathToFileURL } from "node:url";

import { SENTENCE } from "./sentence.ts";
import { formatChars, padName } from "./log.ts";

export const MIN_LENGTH = 1;
export const MAX_LENGTH = 199;

export function validate(text: string): string {
  if (typeof text !== "string") {
    throw new TypeError("entry must be a string");
  }
  if (text.length < MIN_LENGTH) {
    throw new RangeError(`entry must not be empty`);
  }
  if (text.length > MAX_LENGTH) {
    throw new RangeError(
      `entry is ${text.length} characters, limit is ${MAX_LENGTH}`,
    );
  }
  if (/[\r\n]/.test(text)) {
    throw new RangeError("entry must be a single line");
  }
  if (/\s$/.test(text)) {
    throw new RangeError("entry must not end with whitespace");
  }
  return text;
}

export async function writeEntry(
  text: string,
  outputPath: string = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt",
): Promise<{ path: string; text: string }> {
  const line = validate(text);
  await mkdir(dirname(outputPath), { recursive: true });
  await writeFile(outputPath, `${line}\n`, { encoding: "utf8" });
  return { path: outputPath, text: line };
}

const isMain =
  process.argv[1] !== undefined &&
  import.meta.url === pathToFileURL(process.argv[1]).href;

if (isMain) {
  const { path, text } = await writeEntry(SENTENCE);
  if (text.length < MIN_LENGTH || text.length > MAX_LENGTH || /\s$/.test(text)) {
    throw new Error("entry violates the 1-199 character, no-trailing-space rule");
  }
  console.log(`wrote ${text.length} chars to ${path}`);
  console.log(text);
}
