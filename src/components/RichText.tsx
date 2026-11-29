import { Fragment } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { pagePath, PAGES, type PageKey } from "@/site";

// Renders content strings with internal links written as [anchor text](page:page-key).
const LINK = /\[([^\]]+)\]\(page:([a-z-]+)\)/g;

const RichText = ({ text }: { text: string }) => {
  const { language } = useLanguage();
  const parts: React.ReactNode[] = [];
  let last = 0;
  for (const match of text.matchAll(LINK)) {
    const [whole, anchor, key] = match;
    const index = match.index ?? 0;
    parts.push(text.slice(last, index));
    if ((PAGES as string[]).includes(key)) {
      parts.push(
        <a key={index} href={pagePath(key as PageKey, language)} className="font-medium text-primary underline underline-offset-2 hover:no-underline">
          {anchor}
        </a>
      );
    } else {
      parts.push(anchor);
    }
    last = index + whole.length;
  }
  parts.push(text.slice(last));
  return <>{parts.map((part, i) => <Fragment key={i}>{part}</Fragment>)}</>;
};

export default RichText;
