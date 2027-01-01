declare const process: { env?: Record<string, string | undefined> }

/**
 * Client-safe metadata allow-listed from root `amadeus.json` and inlined via `NEXT_PUBLIC_APP_CONFIG`.
 */
export interface PublicAppMeta {
  id: string
  name: string
  shortName: string
  version: string
  description: string
  gradient: string
}

const fallbackMeta: PublicAppMeta = {
  id: "amadeus",
  name: "Amadeus",
  shortName: "mds",
  version: "0.1.0",
  description: "Self hosted end-to-end encrypted cloud storage",
  gradient: "linear-gradient(135deg, #D9FFF3 0%, #5EE6C0 22%, #14A38B 55%, #0B5E63 100%)",
}

function readAppMeta(): PublicAppMeta {
  const raw = typeof process !== "undefined" ? process.env?.NEXT_PUBLIC_APP_CONFIG : undefined
  if (!raw) return fallbackMeta
  try {
    const parsed = JSON.parse(raw) as Partial<PublicAppMeta>
    if (parsed.id && parsed.id !== fallbackMeta.id) return fallbackMeta
    return {
      id: parsed.id ?? fallbackMeta.id,
      name: parsed.name ?? fallbackMeta.name,
      shortName: parsed.shortName ?? fallbackMeta.shortName,
      version: parsed.version ?? fallbackMeta.version,
      description: parsed.description ?? fallbackMeta.description,
      gradient: parsed.gradient ?? fallbackMeta.gradient,
    }
  } catch {
    return fallbackMeta
  }
}

export const appMeta: PublicAppMeta = readAppMeta()
