type PageIntroProps = { eyebrow: string; title: string; description: string; className?: string };

export function PageIntro({ eyebrow, title, description, className }: PageIntroProps) {
  return <section className={`editorial-hero${className ? ` ${className}` : ''}`}><div className="editorial-hero__inner"><span className="eyebrow">{eyebrow}</span><h1>{title}</h1><p>{description}</p></div></section>;
}
