# MoQ Live Broadcast

A live broadcasting demo app built with [Media over QUIC (MoQ)](https://moq.dev) Draft 14, running on Cloudflare's global network.

> **Warning** — This is a **demo project** for educational purposes.
>
> - **MoQ is a draft standard.** The protocol ([IETF Draft 14](https://datatracker.ietf.org/doc/draft-ietf-moq-wg-moq-transport/)) is still evolving — APIs, relay endpoints, and package versions may change without notice.
> - **No authentication.** Anyone who knows a room name can broadcast or watch. Do not use this for sensitive or private streams.
> - **Not production-ready.** There is no access control, rate limiting, or error recovery beyond what the MoQ libraries provide out of the box.

## What is MoQ?

Media over QUIC is a next-generation live media protocol that delivers WebRTC-like latency without the constraints of WebRTC. It uses QUIC for prioritization and partial reliability, WebTransport for browser connectivity, and WebCodecs for hardware-accelerated encoding/decoding.

## Features

- **Live Broadcasting** — Stream your camera, microphone, or screen share
- **Live Playback** — Watch broadcasts with low-latency QUIC delivery
- **Room-based** — Join broadcasts by room name
- **Dark UI** — Clean, responsive interface with live status indicators

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | React 19 + TypeScript |
| Build | Vite + Cloudflare Vite Plugin |
| Transport | WebTransport / QUIC (MoQ Draft 14) |
| Media | WebCodecs + Web Audio |
| Platform | Cloudflare Workers |

## MoQ Dependencies

- `@moq/publish` — Capture and publish media streams
- `@moq/watch` — Subscribe and render broadcasts
- `@moq/net` — WebTransport networking layer
- `@moq/hang` — Media encoding/decoding

## Browser Requirements

**Chromium-based browsers only** (Chrome, Edge, Arc, etc.)

MoQ requires:
- [WebTransport](https://developer.mozilla.org/en-US/docs/Web/API/WebTransport_API)
- [WebCodecs](https://developer.mozilla.org/en-US/docs/Web/API/WebCodecs_API)

Both APIs require a [secure context](https://developer.mozilla.org/en-US/docs/Web/Security/Secure_Contexts) (HTTPS or localhost).

## Quick Start

```bash
# Install dependencies
npm install

# Start the dev server
npm run dev
```

Open `https://localhost:5173` (the dev server uses HTTPS for WebTransport support).

## Usage

### Broadcast

1. Switch to **Broadcast** mode
2. Enter a room name
3. Choose **Camera + Microphone** or **Screen Share**
4. Click **Start Broadcast**

Your stream is published to: `https://draft-14.cloudflare.mediaoverquic.com/{room}/broadcast.hang`

### Watch

1. Switch to **Watch** mode
2. Enter the same room name
3. Click **Connect**

## Architecture

```
Broadcaster (React)          Cloudflare Relay              Viewer (React)
├─ Camera/Screen capture     ├─ WebTransport endpoint      ├─ Subscribe to broadcast
├─ WebCodecs encoding    ──► ├─ MoQ Draft 14 fan-out   ──► ├─ WebCodecs decoding
├─ @moq/publish              └─ Global QUIC delivery       └─ Canvas rendering
```

## Project Structure

```
moq-react/
├── src/
│   ├── components/
│   │   ├── Broadcaster.tsx    # Publish camera/screen
│   │   └── Viewer.tsx         # Subscribe and play
│   ├── types/
│   │   └── moq-elements.d.ts  # TypeScript declarations
│   ├── App.tsx                # Mode toggle (broadcast/watch)
│   ├── App.css                # Dark theme styles
│   └── main.tsx               # Entry point
├── worker/
│   └── index.ts               # Cloudflare Worker
├── index.html
├── package.json
├── vite.config.ts
└── wrangler.jsonc             # Cloudflare config
```

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start the Vite dev server |
| `npm run build` | Build for production |
| `npm run preview` | Preview the production build |
| `npm run deploy` | Deploy to Cloudflare Workers |
| `npm run lint` | Run ESLint |

## Deploy

```bash
npm run deploy
```

Requires [Wrangler](https://developers.cloudflare.com/workers/wrangler/) authentication with your Cloudflare account.

## MoQ Relay

This app uses Cloudflare's public MoQ Draft 14 relay:

```
https://draft-14.cloudflare.mediaoverquic.com
```

Broadcast paths follow the format: `{room-name}/broadcast.hang`

## Adding React Router

The current app uses a simple mode toggle. To add routing:

```tsx
// Swap the mode toggle in App.tsx for your router:
<Route path="/broadcast" element={<Broadcaster />} />
<Route path="/watch/:roomId" element={<Viewer />} />
```

## Resources

- [MoQ Documentation](https://moq.dev)
- [Cloudflare MoQ](https://blog.cloudflare.com/moq/)
- [moq-dev/moq](https://github.com/moq-dev/moq) — Reference implementation
- [WebTransport API](https://developer.mozilla.org/en-US/docs/Web/API/WebTransport_API)
- [WebCodecs API](https://developer.mozilla.org/en-US/docs/Web/API/WebCodecs_API)

## License

MIT
