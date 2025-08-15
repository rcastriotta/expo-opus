import ExpoOpusModule from "./ExpoOpusModule";
import type {
  OpusApplication,
  OpusSampleRate,
  OpusEncodeOptions,
  OpusDecodeOptions,
} from "./ExpoOpus.types";

export type {
  OpusApplication,
  OpusSampleRate,
  OpusEncodeOptions,
  OpusDecodeOptions,
};

/**
 * Encode PCM audio data to Opus format
 * @param pcmData - Raw PCM audio data as ArrayBuffer (16-bit signed integers)
 * @param options - Encoding options including sample rate, channels, and application
 * @returns Promise<ArrayBuffer> - Encoded Opus data
 */
export async function encode(
  pcmData: ArrayBuffer,
  options: OpusEncodeOptions
): Promise<ArrayBuffer> {
  return ExpoOpusModule.encode(
    pcmData,
    options.sampleRate,
    options.channels,
    options.application
  );
}

/**
 * Decode Opus data to PCM audio format
 * @param opusData - Encoded Opus data as ArrayBuffer
 * @param options - Decoding options including sample rate and channels
 * @returns Promise<ArrayBuffer> - Decoded PCM audio data (16-bit signed integers)
 */
export async function decode(
  opusData: ArrayBuffer,
  options: OpusDecodeOptions
): Promise<ArrayBuffer> {
  return ExpoOpusModule.decode(opusData, options.sampleRate, options.channels);
}

/**
 * Get supported sample rates for Opus codec
 * @returns Array of supported sample rates in Hz
 */
export function getSupportedSampleRates(): number[] {
  return ExpoOpusModule.getSupportedSampleRates();
}

/**
 * Get supported application types for Opus codec
 * @returns Array of supported application types
 */
export function getSupportedApplications(): string[] {
  return ExpoOpusModule.getSupportedApplications();
}

// Re-export the module for advanced usage
export { ExpoOpusModule };
