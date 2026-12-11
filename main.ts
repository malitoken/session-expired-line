// Session Expired Line: writes one line to entry.txt in the output directory.
// Mechanism: the pain is not the login, it is the twenty minutes of form-
// filling that died with the session, so the notice mourns the form and
// sentences the user to retyping their life from memory.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "Your session has expired, along with the form you spent twenty minutes filling in; please log in again and retype your life from memory.";
const maxChars = 199;

// Count Unicode code points, matching the gate's character limit.
const count = [...entry].length;
if (count < 1 || count > maxChars) {
  throw new Error(`entry is ${count} characters; limit is ${maxChars}`);
}
if (entry.includes("\n") || entry.includes("\r") || entry.trim() === "") {
  throw new Error("entry must be a single non-empty line");
}

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
const file = join(dir, "entry.txt");
writeFileSync(file, entry, "utf8");
chmodSync(file, 0o644);
console.log(`${entry} (${count}/${maxChars} characters)`);
