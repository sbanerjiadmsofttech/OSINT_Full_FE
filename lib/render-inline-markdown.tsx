import React from "react";

/** Inline markdown: **bold**, *italic*, `code`, [label](url) */
const INLINE_MARKDOWN_RE =
  /\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*|__([^_]+)__|`([^`]+)`|(?<!\*)\*([^*]+)\*(?!\*)/g;

export function parseInlineMarkdown(text: string): React.ReactNode[] {
  if (!text) return [];

  const nodes: React.ReactNode[] = [];
  let lastIndex = 0;
  let key = 0;
  let match: RegExpExecArray | null;

  INLINE_MARKDOWN_RE.lastIndex = 0;
  while ((match = INLINE_MARKDOWN_RE.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }

    if (match[1] !== undefined && match[2] !== undefined) {
      nodes.push(
        <a
          key={key++}
          href={match[2]}
          className="contact-link"
          target="_blank"
          rel="noopener noreferrer"
        >
          {match[1]}
        </a>,
      );
    } else if (match[3]) {
      nodes.push(<strong key={key++}>{match[3]}</strong>);
    } else if (match[4]) {
      nodes.push(<strong key={key++}>{match[4]}</strong>);
    } else if (match[5]) {
      nodes.push(
        <code key={key++} className="mono">
          {match[5]}
        </code>,
      );
    } else if (match[6]) {
      nodes.push(<em key={key++}>{match[6]}</em>);
    }

    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }

  return nodes.length > 0 ? nodes : [text];
}

function toPlainText(value: React.ReactNode): string | null {
  if (value == null || value === false) return null;
  if (typeof value === "string") return value;
  if (typeof value === "number") return String(value);
  return null;
}

type MarkdownTextProps = {
  children?: React.ReactNode;
  className?: string;
  as?: keyof JSX.IntrinsicElements;
};

/** Renders API/LLM strings that may contain lightweight inline markdown. */
export function MarkdownText({
  children,
  className,
  as: Tag = "span",
}: MarkdownTextProps) {
  const text = toPlainText(children);
  if (text == null) return null;

  const trimmed = text.trim();
  if (!trimmed) return null;

  if (!/[*_[\]`]/.test(trimmed)) {
    return <Tag className={className}>{text}</Tag>;
  }

  return <Tag className={className}>{parseInlineMarkdown(text)}</Tag>;
}
