type Props = {
  html: string;
  className?: string;
};

export default function HtmlRenderer({ html, className = "" }: Props) {
  return <div className={`html-fragment ${className}`} dangerouslySetInnerHTML={{ __html: html }} />;
}
