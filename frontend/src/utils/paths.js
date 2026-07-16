export function publicUrl(path) {
  const normalized = path.replace(/^\//, "");
  return `${import.meta.env.BASE_URL}${normalized}`;
}

export function apiUrl(path) {
  return publicUrl(path);
}
