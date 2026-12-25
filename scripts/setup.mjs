import { randomBytes, createHash } from "node:crypto";
import { writeFileSync } from "node:fs";
const repo = process.argv[2];
if (!/^[a-zA-Z0-9-]+\/[\w.-]+$/.test(repo) || /^\.+$/.test(repo.split("/")[1]))
  throw Error("Use npm run setup -- YOUR-USERNAME/YOUR-REPOSITORY");
writeFileSync(".env.local", "VITE_REPOSITORY=" + repo + "\n", { flag: "wx" });
const key = randomBytes(32).toString("hex");
const [user, name] = repo.split("/");
const base =
  "https://" +
  user +
  ".github.io/" +
  (name.toLowerCase() === user.toLowerCase() + ".github.io" ? "" : name + "/");
console.log(
  "Save this private bookmark now. For custom domains, change only the site address.\n" +
    base +
    "#" +
    key,
);
console.log(
  "\nSet the GitHub Actions repository variable EDITOR_DIGEST to\n" +
    createHash("sha256").update(key).digest("hex"),
);
console.log(
  "Only the repository name was written to .env.local. Never put a GitHub token in the bookmark or variables.",
);
