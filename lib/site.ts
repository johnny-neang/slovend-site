/**
 * The site's canonical origin, e.g. "https://slovend.futurenow.co".
 *
 * AUTH_URL already pins the OAuth callback host in production, so everything
 * that prints or encodes our own URL (QR codes, public machine links, the MCP
 * connector URL, PDF headers) follows it from here instead of hardcoding a host.
 *
 * slovend.com and www.slovend.com stay registered and 308-redirect to this host,
 * so QR stickers printed with the old host keep reaching /q/[handle].
 */
export const SITE_ORIGIN = (process.env.AUTH_URL || "https://slovend.futurenow.co").replace(
  /\/+$/,
  "",
);

/** SITE_ORIGIN without the scheme, e.g. "slovend.futurenow.co". */
export const SITE_HOST = SITE_ORIGIN.replace(/^https?:\/\//, "");
