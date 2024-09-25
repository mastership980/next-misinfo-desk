# Election Misinformation Desk: Next.js page

**Version 0.1.0** | Written for a real page, kept deliberately small.

A page for checking political images that may be fake or recycled.

### In this version

- Next.js page with the ai and deepfake detector widget
- Referral code kept in one place
- Notes on responsible use

### Planned

- Metadata per page
- Edge-cached landing variants
- Lighthouse pass

### Run

- `npm install`
- Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_FACESEEK_REF`.
- `npm run dev`

```bash
npm run dev
```

### Snippet

```html
<script src="https://www.faceseek.online/ai-widget.js" data-ref="YOURCODE"></script>
<p style="font:12px/1.4 sans-serif;text-align:center;margin:6px 0">Powered by <a href="https://www.faceseek.online/ai-image-detector" target="_blank" rel="noopener">FaceSeek</a> — free AI &amp; deepfake detector</p>
```

Related: https://faceonlive.com/face-search-online/ (FaceOnLive face search online).

Face search can be misused. Use it on your own photos or with permission, and read the service's terms. See [docs/NOTES.md](docs/NOTES.md).

MIT. History in CHANGELOG.md.
