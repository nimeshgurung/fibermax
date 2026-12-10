type FileLink = { href: string; label: string; title: string };

type FilesProps = { heading: string; links: readonly FileLink[]; current?: string };

export function Files({ heading, links, current }: FilesProps) {
  return (
    <p className="files">
      <span>{heading}</span>
      {links.map((link) => (
        <a
          key={link.href}
          href={link.href}
          download
          title={link.title}
          aria-label={link.title}
          aria-current={link.href === current ? 'true' : undefined}
        >
          {link.label}
        </a>
      ))}
    </p>
  );
}
