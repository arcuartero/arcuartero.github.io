interface Crumb {
  name: string;
  href?: string;
}

const Breadcrumbs = ({ items, tone = "light" }: { items: Crumb[]; tone?: "light" | "dark" }) => (
  <nav aria-label="Breadcrumb" className={`text-sm mb-6 ${tone === "dark" ? "text-white/70" : "text-foreground/60"}`}>
    <ol className="flex flex-wrap items-center gap-1">
      {items.map((item, index) => (
        <li key={item.name} className="flex items-center gap-1">
          {index > 0 && <span aria-hidden="true">/</span>}
          {item.href ? (
            <a href={item.href} className={tone === "dark" ? "!text-white/70 hover:!text-white transition-colors" : "hover:text-primary transition-colors"}>{item.name}</a>
          ) : (
            <span aria-current="page" className={tone === "dark" ? "text-white" : "text-foreground/80"}>{item.name}</span>
          )}
        </li>
      ))}
    </ol>
  </nav>
);

export default Breadcrumbs;
