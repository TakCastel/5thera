export function withBasePath(url: string): string {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || ''
  const normalized = url.startsWith('/') ? url : `/${url}`
  return basePath ? `${basePath}${normalized}` : normalized
}

