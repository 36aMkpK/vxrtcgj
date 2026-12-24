import React from "react";
import { createRoot } from "react-dom/client";
import Site from "./Site.jsx";
import { initialContent, publicContent, upgradeContent } from "./content.mjs";
import { ADMIN_PATH } from "./routes.mjs";
import "./style.css";

const content = publicContent(upgradeContent(initialContent));
const isAdmin = location.pathname.replace(/\/$/, "") === ADMIN_PATH;

if (isAdmin) {
  location.replace("/");
} else {
  createRoot(document.getElementById("root")).render(
    <Site content={content} path={location.pathname} />,
  );
}