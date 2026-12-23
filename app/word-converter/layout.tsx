import type { ReactNode } from "react";
import { ToolFooter, toolMetadata } from "../tool-seo";

export const metadata = toolMetadata("word-converter");

export default function ToolLayout({ children }: { children: ReactNode }) {
  return (
    <>
      {children}
      <ToolFooter slug="word-converter" />
    </>
  );
}
