import { starter, type Content } from "./data";
const repo = import.meta.env.VITE_REPOSITORY as string | undefined;
export const demo = import.meta.env.DEV && !repo;
export const local = import.meta.env.DEV;
export interface RecordData {
  content: Content;
  revision: string;
}
const previewKey = "portfolio-local-preview";
let token = "";
const shortcut = () => location.hash.slice(1);
export async function editing() {
  const key = shortcut();
  if (!/^[a-f0-9]{64}$/.test(key)) return false;
  const digest = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(key),
  );
  return (
    Array.from(new Uint8Array(digest), (v) =>
      v.toString(16).padStart(2, "0"),
    ).join("") === import.meta.env.VITE_EDITOR_DIGEST
  );
}
export function published(): RecordData {
  if (demo) {
    try {
      const row = JSON.parse(localStorage.getItem(previewKey) || "null");
      if (row?.content) return row;
    } catch {}
  }
  return { content: starter, revision: "" };
}
export function lock() {
  token = "";
}
async function request(path: string, body?: object) {
  const res = await fetch("https://api.github.com/" + path, {
    method: body ? "PUT" : "GET",
    redirect: "error",
    referrerPolicy: "no-referrer",
    cache: "no-store",
    headers: {
      Authorization: "Bearer " + token,
      Accept: "application/vnd.github+json",
      ...(body ? { "Content-Type": "application/json" } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  return parse(res);
}
async function parse(res: Response) {
  if ([409, 422].includes(res.status))
    throw Error(
      "Version conflict. Copy your edits and reopen the bookmark to load the latest version.",
    );
  if (!res.ok)
    throw Error(
      local
        ? "Check gh auth login, repository ownership, and main branch access."
        : "Check your GitHub owner key, repository permissions and main branch.",
    );
  return res.json();
}
async function file(body?: object) {
  if (local)
    return parse(
      await fetch("/__publish", {
        method: "POST",
        headers: {
          "X-Local-Key": shortcut(),
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body || {}),
      }),
    );
  const path = "repos/" + repo + "/contents/src/content.json";
  return request(path + (body ? "" : "?ref=main"), body);
}
export async function unlock(key: string): Promise<RecordData> {
  if (demo) return published();
  if (!repo || !(await editing())) throw Error("Editor not configured.");
  if (!local) {
    if (!/^github_pat_[a-zA-Z0-9_]+$/.test(key))
      throw Error("Use a fine-grained GitHub token for this repository only.");
    token = key;
    const user = await request("user");
    if (user.login.toLowerCase() !== repo.split("/")[0].toLowerCase())
      throw Error("Only the repository owner can edit.");
  }
  const { content, sha } = await file();
  if (!content || !sha)
    throw Error("Missing content or file too large for the editor.");
  return {
    content: JSON.parse(
      new TextDecoder().decode(
        Uint8Array.from(atob(content), (c) => c.charCodeAt(0)),
      ),
    ),
    revision: sha,
  };
}
export async function save(data: Content, sha: string) {
  if (demo) {
    localStorage.setItem(
      previewKey,
      JSON.stringify({ content: data, revision: "preview" }),
    );
    return "preview";
  }
  const bytes = new TextEncoder().encode(JSON.stringify(data, null, 2) + "\n");
  if (bytes.length > 950000)
    throw Error(
      "Portfolio text exceeds 950 KB. Shorten posts or link to long articles.",
    );
  const content = btoa(
    Array.from(bytes, (b) => String.fromCharCode(b)).join(""),
  );
  const result = await file({
    sha,
    content,
    branch: "main",
    message: "Update portfolio content",
  });
  if (!result.content?.sha)
    throw Error("Could not confirm the commit. Check GitHub before retrying.");
  return result.content.sha as string;
}
