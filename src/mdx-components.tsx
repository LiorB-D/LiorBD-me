import type { MDXComponents } from "mdx/types";
import { postComponents } from "@/app/components/PostComponents";
import "katex/dist/katex.min.css";

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return { ...postComponents, ...components };
}
