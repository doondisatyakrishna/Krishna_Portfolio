import { createRoot } from "react-dom/client";
import { lazy, Suspense } from "react";
import App from "./App";
import { Context } from "./data";
import { editing, published, lock } from "./store";
import "./index.css";
const Editor = lazy(() => import("./Editor"));
async function start() {
  const root = createRoot(document.getElementById("root")!);
  const privateView = await editing();
  window.addEventListener("hashchange", async () => {
    if (privateView || (await editing())) {
      lock();
      location.reload();
    }
  });
  if (privateView) {
    window.addEventListener("pageshow", (e) => {
      if (e.persisted) location.reload();
    });
    root.render(
      <Suspense fallback="Loading…">
        <Editor />
      </Suspense>,
    );
  } else {
    const { content } = published();
    document.title = content.profile.name;
    root.render(
      <Context.Provider value={content}>
        <App />
      </Context.Provider>,
    );
  }
}
start();
