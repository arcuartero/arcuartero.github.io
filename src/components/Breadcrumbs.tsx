interface Crumb {
  name: string;
  href?: string;
}

const Breadcrumbs = ({ items }: { items: Crumb[] }) => (
  <nav aria-label="Breadcrumb" className="text-sm text-foreground/60 mb-6">
    <ol className="flex flex-wrap items-center gap-1">
      {items.map((item, index) => (
        <li key={item.name} className="flex items-center gap-1">
          {index > 0 && <span aria-hidden="true">/</span>}
          {item.href ? (
            <a href={item.href} className="hover:text-primary transition-colors">{item.name}</a>
          ) : (
            <span aria-current="page" className="text-foreground/80">{item.name}</span>
          )}
        </li>
      ))}
    </ol>
  </nav>
);

export default Breadcrumbs;
