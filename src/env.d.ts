/// <reference path="../.astro/types.d.ts" />
/// <reference types="astro/client" />

interface Window {
  // Safari < 14.1 exposes the Web Audio API under a prefixed name
  webkitAudioContext?: typeof AudioContext
}
