export function sitePath(path = '/'): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}/${path.replace(/^\/+/, '')}`;
}

export function projectPath(slug: string): string {
  return sitePath(`/projects/${slug}/`);
}
