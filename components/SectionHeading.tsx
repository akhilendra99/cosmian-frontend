interface HeadingProps { eyebrow: string; title: string; description?: string }
export function SectionHeading({ eyebrow,title,description }: HeadingProps) {
  return <div className="section-heading"><p className="eyebrow">{eyebrow}</p><h2>{title}</h2>{description && <p className="lead">{description}</p>}</div>;
}
