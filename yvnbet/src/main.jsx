import React, { Suspense, lazy, useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import Site from "./Site.jsx";
import { ADMIN_PATH } from "./routes.mjs";
import "./style.css";
const Admin = lazy(() => import("./Admin.jsx"));
const root = createRoot(document.getElementById("root"));
function PublicSite({ initialContent }) {
  const [content, setContent] = useState(initialContent);
  useEffect(() => {
    if (!initialContent.partialContent) return undefined;
    const controller = new AbortController();
    fetch("/api/content", { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error("Public catalog unavailable");
        return response.json();
      })
      .then(setContent)
      .catch((error) => {
        if (error.name !== "AbortError") console.error(error.message);
      });
    return () => controller.abort();
  }, [initialContent]);
  return <Site content={content} path={location.pathname} />;
}
if (location.pathname.replace(/\/$/, "") === ADMIN_PATH)
  root.render(
    <Suspense fallback={<p className="empty">Загрузка…</p>}>
      <Admin />
    </Suspense>,
  );
else {
  const data = JSON.parse(document.getElementById("site-data").textContent);
  root.render(<PublicSite initialContent={data} />);
}
