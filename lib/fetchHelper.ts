/**
 * Intentionally fragile fetch helper.
 * Uses a hostname that will never resolve so build-time execution is obvious.
 * The fetch failure (ENOTFOUND / ECONNREFUSED) will appear in build logs
 * only if this code is actually evaluated during the build.
 */
export async function fetchRemoteData(): Promise<string> {
  const url = "http://missing-service:4005/test";
  console.log(`[fetchRemoteData] about to fetch ${url}`);
  try {
    const res = await fetch(url, { cache: "no-store" });
    const text = await res.text();
    console.log(`[fetchRemoteData] received ${text.length} bytes`);
    return text;
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err);
    console.log(`[fetchRemoteData] fetch failed (expected): ${message}`);
    return `FETCH_FAILED: ${message}`;
  }
}
