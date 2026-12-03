import Markdown from "react-markdown";
import rehypeKatex from "rehype-katex";
import rehypeStringify from "rehype-stringify";
import remarkMath from "remark-math";
import "katex/dist/katex.min.css";
import { postComponents } from "./PostComponents";
import rehypeRaw from "rehype-raw";
export default function MarkdownBlock({
  content,
  className = "",
}: {
  content: string;
  className?: string;
}) {
  return (
    <Markdown
      className={className}
      remarkPlugins={[remarkMath]}
      rehypePlugins={[rehypeKatex, rehypeRaw, rehypeStringify]}
      components={postComponents}
    >
      {content}
    </Markdown>
  );
}
