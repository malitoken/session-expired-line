// Session-expired notice one-liner entry writer.
// Why this line lands: users do not mourn the login screen, they mourn the
// twenty minutes of form-filling that died with the session. Naming that
// loss, then sentencing them to retype their life from memory, makes the
// familiar annoyance feel freshly unfair.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const expiredNotice =
  "Your session has expired, along with the form you spent twenty minutes filling in; please log in again and retype your life from memory.";
const noticeLimit = 199;

// Measure in Unicode code points to match how the checker counts characters.
const noticeCount = [...expiredNotice].length;
if (noticeCount < 1 || noticeCount > noticeLimit) {
  throw new Error(
    `expired notice is ${noticeCount} code points, limit is ${noticeLimit}`,
  );
}
if (expiredNotice.includes("\n") || expiredNotice.includes("\r")) {
  throw new Error("expired notice must be exactly one line");
}
// Guard against a notice that is technically present but says nothing.
if (expiredNotice.trim() === "") {
  throw new Error("expired notice is blank; the lost form deserves words");
}

const sessionOutDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(sessionOutDir, { recursive: true });
const sessionEntryPath = join(sessionOutDir, "entry.txt");
writeFileSync(sessionEntryPath, expiredNotice, "utf8");
chmodSync(sessionEntryPath, 0o644);
console.log(`${expiredNotice} (${noticeCount}/${noticeLimit} characters)`);
