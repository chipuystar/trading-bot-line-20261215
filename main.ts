import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// 3 AM, a losing position, and a bot reporting in like this is all
// perfectly normal. The alert format sells the scene; the last clause
// is the twist a half-asleep human actually laughs at.
const status =
  "03:00 — Down 8%. I bought the dip, it opened a basement, and now we're long the basement. No action needed. I already took it.";

// Fail loudly rather than ship a line the gate would refuse: the sealed
// scorer takes UTF-8 text of 1-140 characters, not only white space, and
// the brief wants one status line under 140 characters with no links.
function validate(text: string): void {
  const problems: string[] = [];
  if (text.trim().length === 0) {
    problems.push("line is blank");
  }
  if (text.length < 1 || text.length >= 140) {
    problems.push(`length ${text.length} is not under 140 characters`);
  }
  if (/[\r\n]/.test(text)) {
    problems.push("line contains a line break");
  }
  if (/https?:\/\/|www\./i.test(text)) {
    problems.push("line contains a link");
  }
  if (problems.length > 0) {
    console.error(`invalid status line: ${problems.join("; ")}`);
    process.exit(1);
  }
}

validate(status);

const out = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, status + "\n", "utf8");
console.log(status);
console.log(`characters: ${status.length}`);
