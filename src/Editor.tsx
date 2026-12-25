import { useState, useEffect, type FormEvent } from "react";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import {
  demo,
  local,
  lock,
  unlock,
  published,
  save,
  type RecordData,
} from "./store";
import type { Content } from "./data";
import "./editor.css";

const sections = {
  blogs: "Blogs",
  profile: "Profile",
  projects: "Projects",
  experience: "Experience",
  skills: "Skills",
  interests: "Interests",
  updates: "News",
};
type Section = keyof typeof sections;
const fields: Record<Section, string[]> = {
  profile: [
    "name",
    "title",
    "tagline",
    "bio",
    "philosophy",
    "status",
    "education",
    "institution",
    "graduationYear",
    "CGPA",
    "location",
    "email",
    "github",
    "linkedin",
    "kaggle",
    "leetcode",
    "medium",
    "youtube",
    "website",
    "resumeUrl",
    "twitter",
    "scholar",
    "avatar",
    "binaryMarquee",
    "blogHeading",
    "blogIntro",
  ],
  blogs: ["title", "date", "category", "summary", "content"],
  projects: [
    "title",
    "category",
    "description",
    "technologies",
    "highlights",
    "github",
    "live",
  ],
  experience: [
    "role",
    "organization",
    "date",
    "location",
    "description",
    "technologies",
  ],
  skills: ["category", "items"],
  interests: ["title", "description"],
  updates: ["title", "date", "description", "link", "linkText"],
};
const labels: Record<string, string> = {
  avatar: "Photo URL (blank for original)",
  content: "Post body · Markdown",
  items: "Skills · comma separated",
  technologies: "Technologies · comma separated",
  highlights: "Highlights · comma separated",
  link: "Link · HTTPS or #blogs",
  resumeUrl: "Résumé URL",
  blogHeading: "Blog heading",
  blogIntro: "Blog introduction",
  binaryMarquee: "Scrolling binary text",
  linkText: "Link label",
  graduationYear: "Graduation year",
  CGPA: "CGPA",
  github: "GitHub URL",
  linkedin: "LinkedIn URL",
  kaggle: "Kaggle URL",
  leetcode: "LeetCode URL",
  medium: "Medium URL",
  youtube: "YouTube URL",
  website: "Website URL",
  live: "Demo URL",
  twitter: "X URL",
  scholar: "Scholar URL",
};
const lists = ["items", "technologies", "highlights"];
const urls = [
  "github",
  "linkedin",
  "kaggle",
  "leetcode",
  "medium",
  "youtube",
  "website",
  "avatar",
  "resumeUrl",
  "twitter",
  "scholar",
  "live",
  "link",
];
const required: Record<Section, string[]> = {
  blogs: ["title", "date", "content"],
  profile: ["name", "title", "blogHeading"],
  projects: ["title", "description"],
  experience: ["role", "organization"],
  interests: ["title", "description"],
  skills: ["category", "items"],
  updates: ["title", "date"],
};
type Entry = Record<string, string | string[]>;
function entries(data: Content, s: Section): Entry[] {
  return (s === "profile" ? [data.profile] : data[s]) as unknown as Entry[];
}
function validate(data: Content) {
  for (const s of Object.keys(sections) as Section[]) {
    for (const [i, e] of entries(data, s).entries()) {
      for (const key of fields[s]) {
        const value = String(e[key] ?? "").trim();
        const label =
          sections[s] + " " + (i + 1) + " · " + (labels[key] || key);
        if (required[s].includes(key) && !value)
          throw Error(label + " is required.");
        if (
          key === "email" &&
          value &&
          !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
        )
          throw Error("Check your email address.");
        if (
          urls.includes(key) &&
          value &&
          !(key === "link" && value === "#blogs") &&
          (!URL.canParse(value) || !/^https:\/\//i.test(value))
        )
          throw Error(label + " needs a full https:// address.");
      }
    }
  }
}

function day(offset = 0, iso?: string) {
  const d = iso ? new Date(iso + "T12:00:00") : new Date();
  d.setDate(d.getDate() + offset);
  return [
    d.getFullYear(),
    String(d.getMonth() + 1).padStart(2, "0"),
    String(d.getDate()).padStart(2, "0"),
  ].join("-");
}
export default function Editor() {
  const [row, setRow] = useState<RecordData | undefined>(
    demo ? published() : undefined,
  );
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  async function login(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const form = event.currentTarget;
    const key = String(new FormData(form).get("key") || "").trim();
    form.reset();
    setBusy(true);
    try {
      setRow(await unlock(key));
    } catch (e) {
      lock();
      setError(e instanceof Error ? e.message : "Unable to open editor.");
    } finally {
      setBusy(false);
    }
  }
  return (
    <main className="studio">
      <div className="blob-field">
        <div className="blob blob-a" />
        <div className="blob blob-b" />
      </div>
      {row ? (
        <Workspace row={row} />
      ) : (
        <form className="glass login" onSubmit={login}>
          <small>PORTFOLIO / OWNER</small>
          <h1>Open editor</h1>
          <p>{import.meta.env.VITE_REPOSITORY}</p>
          {local ? (
            <p>Use the GitHub account signed in on this computer.</p>
          ) : (
            <>
              <label>
                GitHub key
                <input
                  type="password"
                  required
                  name="key"
                  autoComplete="off"
                  spellCheck={false}
                />
              </label>
              <p>
                Use a fine-grained token limited to this repository. It stays in
                this tab’s memory and goes only to GitHub.
              </p>
            </>
          )}
          <button className="primary" disabled={busy}>
            {busy
              ? "Checking…"
              : local
                ? "Open with GitHub CLI"
                : "Open editor"}
          </button>
          <p role="alert">{error}</p>
          <a href="./">← Portfolio</a>
        </form>
      )}
    </main>
  );
}
function Workspace({ row }: { row: RecordData }) {
  const [data, setData] = useState(row.content);
  const [revision, setRevision] = useState(row.revision);
  const [s, select] = useState<Section>("blogs");
  const [index, choose] = useState(0);
  const [dirty, mark] = useState(false);
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  const [preview, show] = useState(false);
  const items = entries(data, s);
  const item = items[index];
  useEffect(() => {
    if (!dirty) return;
    function warn(e: BeforeUnloadEvent) {
      e.preventDefault();
      e.returnValue = true;
    }
    addEventListener("beforeunload", warn);
    return () => removeEventListener("beforeunload", warn);
  }, [dirty]);
  function change(edit: (list: Entry[]) => void) {
    const next = structuredClone(data);
    edit(entries(next, s));
    setData(next);
    mark(true);
    setStatus("");
  }
  function add() {
    const entry: Entry = { id: crypto.randomUUID() };
    for (const k of fields[s]) entry[k] = lists.includes(k) ? [] : "";
    if (s === "blogs") entry.date = day();
    change((list) => list.unshift(entry));
    choose(0);
    show(false);
  }
  function move(to: number) {
    change((list) => list.splice(to, 0, ...list.splice(index, 1)));
    choose(to);
  }
  async function publish() {
    try {
      setBusy(true);
      const copy = structuredClone(data);
      for (const section of Object.keys(sections) as Section[])
        for (const e of entries(copy, section)) {
          for (const key of lists)
            if (Array.isArray(e[key]))
              e[key] = e[key].map((v) => v.trim()).filter(Boolean);
        }
      validate(copy);
      const commit = await save(copy, revision);
      setData(copy);
      setRevision(commit);
      mark(false);
      setStatus(
        demo
          ? "Saved in this browser only."
          : "Saved to GitHub. Check Actions for deployment progress.",
      );
    } catch (e) {
      setStatus(e instanceof Error ? e.message : "Could not publish.");
    } finally {
      setBusy(false);
    }
  }
  return (
    <>
      <header>
        <div>
          <small>
            {demo ? "LOCAL PREVIEW · THIS BROWSER ONLY" : "OWNER / PORTFOLIO"}
          </small>
          <h1>Content editor</h1>
        </div>
        <div className="flex items-center gap-3 flex-wrap">
          <a href={viewUrl()} target="_blank" rel="noopener">
            View site ↗
          </a>
          {!demo && (
            <button
              disabled={busy}
              onClick={async () => {
                if (dirty && !confirm("Discard unpublished changes?")) return;
                mark(false);
                lock();
                location.replace("./");
              }}
            >
              Close editor
            </button>
          )}
          <button
            disabled={busy || (!dirty && !!revision)}
            className="primary"
            onClick={publish}
          >
            {busy ? "Saving…" : demo ? "Save preview" : "Publish all changes"}
          </button>
        </div>
      </header>
      <p role="status">
        {status ||
          (dirty
            ? "Unpublished changes across sections. Keep this tab open."
            : "Choose a section to edit. All saved content is public.")}
      </p>
      <fieldset disabled={busy}>
        <nav>
          {(Object.keys(sections) as Section[]).map((k) => (
            <button
              key={k}
              aria-pressed={s === k}
              onClick={() => {
                select(k);
                choose(0);
                show(false);
              }}
            >
              {sections[k]}
            </button>
          ))}
        </nav>
        <div className="workspace">
          <aside>
            {s !== "profile" && (
              <button className="primary" onClick={add}>
                + {s === "blogs" ? "New post" : "Add entry"}
              </button>
            )}
            {items.map((e, i) => (
              <button
                key={i}
                aria-pressed={index === i}
                onClick={() => {
                  choose(i);
                  show(false);
                }}
              >
                {s === "profile"
                  ? "Personal details"
                  : e.title || e.role || e.category || "Untitled"}
              </button>
            ))}
          </aside>
          <section className="glass">
            {!item ? (
              <div className="py-12 text-center">
                <h2>{s === "blogs" ? "No posts yet" : "No entries yet"}</h2>
                <p>Use the + button to get started.</p>
              </div>
            ) : (
              <>
                <div className="flex gap-2 items-center flex-wrap mb-5">
                  <h2 className="mr-auto">{sections[s]}</h2>
                  {s !== "profile" && (
                    <>
                      <button disabled={!index} onClick={() => move(index - 1)}>
                        ↑ Up
                      </button>
                      <button
                        disabled={index === items.length - 1}
                        onClick={() => move(index + 1)}
                      >
                        ↓ Down
                      </button>
                      <button
                        className="remove"
                        onClick={() => {
                          if (confirm("Remove this entry when you publish?")) {
                            change((list) => list.splice(index, 1));
                            choose(0);
                            show(false);
                          }
                        }}
                      >
                        Remove
                      </button>
                    </>
                  )}
                </div>
                {fields[s].map((k) => {
                  const v = item[k] ?? "";
                  const props = {
                    value: Array.isArray(v) ? v.join(",") : v,
                    onChange: (
                      ev: React.ChangeEvent<
                        HTMLInputElement | HTMLTextAreaElement
                      >,
                    ) => {
                      const text = ev.target.value;
                      change((list) => {
                        list[index][k] = lists.includes(k)
                          ? text.split(",")
                          : text;
                      });
                    },
                  };
                  if (s === "blogs" && k === "date") {
                    const raw = String(v);
                    const iso = /^\d{4}-\d{2}-\d{2}$/.test(raw)
                      ? raw
                      : raw && !Number.isNaN(Date.parse(raw))
                        ? new Date(raw).toLocaleDateString("sv-SE")
                        : "";
                    const setDay = (date: string) =>
                      change((list) => {
                        list[index].date = date;
                      });
                    return (
                      <div className="mb-5" key={k}>
                        <label>
                          Post date *
                          <input
                            type="date"
                            required
                            value={iso}
                            onChange={(e) => setDay(e.target.value)}
                          />
                        </label>
                        <div className="flex flex-wrap gap-2">
                          <button onClick={() => setDay(day(-1, iso))}>
                            −1 day
                          </button>
                          <button onClick={() => setDay(day())}>Today</button>
                          <button onClick={() => setDay(day(1, iso))}>
                            +1 day
                          </button>
                        </div>
                        <p className="text-xs mt-2">
                          Display date only. Future dates do not delay
                          publishing.
                        </p>
                      </div>
                    );
                  }
                  return (
                    <label key={k}>
                      {labels[k] || k[0].toUpperCase() + k.slice(1)}
                      {required[s].includes(k) ? " *" : ""}
                      {[
                        "content",
                        "bio",
                        "description",
                        "summary",
                        "philosophy",
                      ].includes(k) ? (
                        <textarea rows={k === "content" ? 14 : 3} {...props} />
                      ) : (
                        <input {...props} />
                      )}
                    </label>
                  );
                })}
                {s === "blogs" && (
                  <>
                    <button onClick={() => show(!preview)}>
                      {preview ? "Hide preview" : "Preview post"}
                    </button>
                    {preview && (
                      <article className="markdown-body mt-5">
                        <h1>{item.title}</h1>
                        <Markdown remarkPlugins={[remarkGfm]}>
                          {String(item.content)}
                        </Markdown>
                      </article>
                    )}
                  </>
                )}
              </>
            )}
          </section>
        </div>
      </fieldset>
    </>
  );
}

function viewUrl() {
  if (!local || demo) return "./";
  const [user, name] = String(import.meta.env.VITE_REPOSITORY).split("/");
  return (
    "https://" +
    user +
    ".github.io/" +
    (name.toLowerCase() === user.toLowerCase() + ".github.io" ? "" : name + "/")
  );
}
