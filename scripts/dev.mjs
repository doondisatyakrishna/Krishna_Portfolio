import { createServer, loadEnv } from "vite";
import { randomBytes, createHash } from "node:crypto";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
const run = promisify(execFile);
const key = randomBytes(32).toString("hex");
const repo = loadEnv("development", process.cwd()).VITE_REPOSITORY;
const origin = "http://127.0.0.1:5173";
process.env.VITE_EDITOR_DIGEST = createHash("sha256").update(key).digest("hex");
async function gh(path, input) {
  const args = ["api", "--hostname", "github.com", path];
  if (input) args.push("--method", "PUT", "--input", "-");
  const result = run("gh", args, { maxBuffer: 3000000, timeout: 30000 });
  if (input) result.child.stdin.end(JSON.stringify(input));
  return JSON.parse((await result).stdout);
}
const server = await createServer({
  server: { host: "127.0.0.1", port: 5173, strictPort: true, cors: false },
  plugins: [
    {
      name: "local-owner",
      configureServer(s) {
        s.middlewares.use("/__publish", async (req, res) => {
          res.setHeader("Cache-Control", "no-store");
          res.setHeader("Content-Type", "application/json");
          const fail = (code) => {
            res.statusCode = code;
            res.end("{}");
          };
          if (
            !repo ||
            !/^[-a-z0-9]+\/[\w.-]+$/i.test(repo) ||
            req.method !== "POST" ||
            req.headers.host !== "127.0.0.1:5173" ||
            req.headers.origin !== origin ||
            req.headers["x-local-key"] !== key
          )
            return fail(403);
          try {
            const owner = (await gh("user")).login;
            if (owner.toLowerCase() !== repo.split("/")[0].toLowerCase())
              return fail(403);
            let text = "";
            req.setEncoding("utf8");
            for await (const part of req) {
              text += part;
              if (text.length > 1500000) return fail(413);
            }
            const { sha, content } = JSON.parse(text);
            const path = "repos/" + repo + "/contents/src/content.json";
            if (sha === undefined) {
              const file = await gh(path + "?ref=main");
              res.end(JSON.stringify({ content: file.content, sha: file.sha }));
            } else {
              if (
                !/^[a-f0-9]{40}$/.test(sha) ||
                typeof content !== "string" ||
                !JSON.parse(Buffer.from(content, "base64").toString()).profile
              )
                return fail(400);
              const saved = await gh(path, {
                sha,
                content,
                branch: "main",
                message: "Update portfolio content",
              });
              res.end(JSON.stringify({ content: { sha: saved.content.sha } }));
            }
          } catch (e) {
            fail(/409|422/.test(e.stderr || "") ? 409 : 502);
          }
        });
      },
    },
  ],
});
await server.listen();
console.log(
  "Portfolio " +
    origin +
    "/\nPrivate local editor " +
    origin +
    "/#" +
    key +
    "\n" +
    (repo ? "Publishing to " + repo + " via GitHub CLI" : "Local preview only"),
);
