import { Fragment } from "react";
import TLink from "./TLink";

/** Renders `**bold**` and `[text](/link/)` markup from the content files. */
export default function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)\s]+\))/g).map((part, i) => {
        if (part.startsWith("**")) return <strong key={i}>{part.slice(2, -2)}</strong>;
        const link = part.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);
        if (link)
          return (
            <TLink key={i} href={link[2]} className="link-inline">
              {link[1]}
            </TLink>
          );
        return <Fragment key={i}>{part}</Fragment>;
      })}
    </>
  );
}

export const plain = (text: string) => text.replace(/\*\*/g, "").replace(/\[([^\]]+)\]\([^)\s]+\)/g, "$1");
