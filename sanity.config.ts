"use client";

// Sanity Studio, embedded at /studio.
import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { apiVersion, dataset, projectId } from "./sanity/env";
import { programme } from "./sanity/schemaTypes/programme";

export default defineConfig({
  name: "ikigai",
  title: "IKIGAI website",
  basePath: "/studio",
  projectId,
  dataset,
  schema: { types: [programme] },
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title("Content")
          .items([S.documentTypeListItem("programme").title("Upcoming programmes")]),
    }),
  ],
  apiVersion,
});
