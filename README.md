# Gicowd Tools v3

Static GitHub Pages site. Twelve tools, RU/EN, searchable dashboard, square UI, animated pointer-reactive gradient. No backend, analytics or advertisements. Only the metadata tool can make optional external requests, on explicit button clicks. The host receives normal asset requests. Only the language preference is stored locally. Use HTTPS; for highly sensitive TOTP seeds prefer a trusted offline authenticator.

- `/2fa/` — TOTP current/next code
- `/password/` — random password generator
- `/uuid/` — UUID v4
- `/hash/` — text/file hashing, SHA-256/512/384/1, 32 MiB file limit
- `/qr/` — QR generation, PNG download, 1000 UTF-8 bytes
- `/base64/` — UTF-8 Base64, also accepts Base64URL input
- `/json/` — format/minify/download JSON (normal JavaScript numeric precision)
- `/timestamp/` — Unix seconds/milliseconds ↔ ISO 8601
- `/metadata/` — advanced browser/device/display/privacy/API/session diagnostics; optional IP/ASN/approximate geolocation via ipapi.co and bounded speed test to Cloudflare. No identifiers stored or fingerprint database. External services see request IP and may rate-limit; no location permission requested.
- `/exif/` — standard TIFF EXIF fields from JPEG/PNG/WebP/TIFF, GPS if present, 32 MiB limit; not a full forensic parser, no MakerNote or XMP parsing
- `/jwt/` — decode three-part JWS JWT header and payload, no verification
- `/url/` — remove common tracking query parameters (signed URLs may break)

## Deploy

Extract the zip and upload its contents, including directories, to the root of the `gicowd-tools` repo. Enable Pages from `main` / `(root)`. Set custom domain `tools.gicowd.cyou`, add CNAME `tools` → `misterkvadrat.github.io.` in NicNames and enable HTTPS. Do not change the existing 2FA, mail or root DNS records. If already deployed, replace files in the existing repo. Old unused files in the `2fa/` subdirectory can be removed. On short screens or when the mobile keyboard opens, panels may scroll internally to keep all controls accessible; the document stays fixed.

QR encoder vendored from qrcode-terminal; see `vendor/LICENSE`.
