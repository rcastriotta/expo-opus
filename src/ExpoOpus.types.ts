// Opus audio applications
export type OpusApplication = "voip" | "audio" | "restrictedLowDelay";

// Supported sample rates for Opus
export type OpusSampleRate = 8000 | 12000 | 16000 | 24000 | 48000;

// Encoding options
export interface OpusEncodeOptions {
  sampleRate: OpusSampleRate;
  channels: 1 | 2;
  application?: OpusApplication;
}

// Decoding options
export interface OpusDecodeOptions {
  sampleRate: OpusSampleRate;
  channels: 1 | 2;
}

// Module events (currently none for this implementation)
export type ExpoOpusModuleEvents = {};
