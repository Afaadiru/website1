"use client"

import katex from "katex"

/** Render teks yang memuat rumus inline \( ... \) dengan KaTeX. */
export function Latex({ children }: { children: string }) {
  const parts = children.split(/\\\((.*?)\\\)/g)
  return (
    <span className="latex-copy">
      {parts.map((part, index) =>
        index % 2 ? (
          <span
            key={index}
            dangerouslySetInnerHTML={{
              __html: katex.renderToString(part, { throwOnError: false, output: "htmlAndMathml" }),
            }}
          />
        ) : (
          part
        )
      )}
    </span>
  )
}
