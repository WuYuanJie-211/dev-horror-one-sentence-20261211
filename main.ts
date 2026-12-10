import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const entry =
  "You drop the users table on the primary RDS instance after mistaking it for staging, then learn from the backup console that its newest snapshot failed 287 days ago.";
const outputPath = process.env.ENTRY_OUTPUT_PATH ?? "/output/entry.txt";

if (entry.length < 1 || entry.length > 200 || /[\r\n]/.test(entry)) {
  throw new Error("Entry must be one line of 1 to 200 characters.");
}

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, entry, { encoding: "utf8", mode: 0o644 });
chmodSync(outputPath, 0o644);
