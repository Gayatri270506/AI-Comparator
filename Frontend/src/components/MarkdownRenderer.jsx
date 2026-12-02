import React from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { vscDarkPlus } from "react-syntax-highlighter/dist/esm/styles/prism";

function CodeBlock({ inline, className, children }) {
  const match = /language-(\w+)/.exec(className || "");

  const copyCode = () => {
    navigator.clipboard.writeText(String(children).replace(/\n$/, ""));
    alert("Code copied!");
  };

  if (!inline && match) {
    return (
      <div className="relative my-4">

        <button
          onClick={copyCode}
          className="absolute right-3 top-3 rounded-lg bg-blue-600 px-3 py-1 text-sm hover:bg-blue-700 transition"
        >
          Copy Code
        </button>

        <SyntaxHighlighter
          style={vscDarkPlus}
          language={match[1]}
          PreTag="div"
        >
          {String(children).replace(/\n$/, "")}
        </SyntaxHighlighter>

      </div>
    );
  }

  return (
    <code className="rounded bg-slate-800 px-1 py-0.5">
      {children}
    </code>
  );
}

function MarkdownRenderer({ text }) {
  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      components={{
        code: CodeBlock,

        h1: ({ children }) => (
          <h1 className="text-3xl font-bold my-4">
            {children}
          </h1>
        ),

        h2: ({ children }) => (
          <h2 className="text-2xl font-bold my-3">
            {children}
          </h2>
        ),

        h3: ({ children }) => (
          <h3 className="text-xl font-bold my-2">
            {children}
          </h3>
        ),

        p: ({ children }) => (
          <p className="leading-8 mb-3">
            {children}
          </p>
        ),

        ul: ({ children }) => (
          <ul className="list-disc ml-6 mb-3">
            {children}
          </ul>
        ),

        ol: ({ children }) => (
          <ol className="list-decimal ml-6 mb-3">
            {children}
          </ol>
        ),

        table: ({ children }) => (
          <table className="table-auto border-collapse border border-gray-500 my-4">
            {children}
          </table>
        ),

        th: ({ children }) => (
          <th className="border border-gray-500 px-3 py-2 bg-slate-700">
            {children}
          </th>
        ),

        td: ({ children }) => (
          <td className="border border-gray-500 px-3 py-2">
            {children}
          </td>
        ),
      }}
    >
      {text}
    </ReactMarkdown>
  );
}

export default MarkdownRenderer;