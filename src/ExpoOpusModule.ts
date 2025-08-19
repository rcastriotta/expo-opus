import { NativeModule, requireNativeModule } from "expo";

import { ExpoOpusModuleEvents, OpusApplication } from "./ExpoOpus.types";

interface ExpoOpusModuleNative {
  encode(
    pcmData: number[],
    sampleRate: number,
    channels: number,
    application?: OpusApplication
  ): Promise<number[]>;
  decode(
    opusData: number[],
    sampleRate: number,
    channels: number
  ): Promise<number[]>;
  getSupportedSampleRates(): number[];
  getSupportedApplications(): string[];
}

// This call loads the native module object from the JSI.
const nativeModule = requireNativeModule<ExpoOpusModuleNative>("ExpoOpus");

// Create a wrapper that handles ArrayBuffer conversion
class ExpoOpusModule {
  async encode(
    pcmData: ArrayBuffer,
    sampleRate: number,
    channels: number,
    application?: OpusApplication
  ): Promise<ArrayBuffer> {
    // Convert ArrayBuffer to Uint8Array (number array)
    const inputArray = Array.from(new Uint8Array(pcmData));
    
    // Call native function
    const outputArray = await nativeModule.encode(inputArray, sampleRate, channels, application);
    
    // Convert back to ArrayBuffer
    return new Uint8Array(outputArray).buffer;
  }

  async decode(
    opusData: ArrayBuffer,
    sampleRate: number,
    channels: number
  ): Promise<ArrayBuffer> {
    // Convert ArrayBuffer to Uint8Array (number array)
    const inputArray = Array.from(new Uint8Array(opusData));
    
    // Call native function
    const outputArray = await nativeModule.decode(inputArray, sampleRate, channels);
    
    // Convert back to ArrayBuffer
    return new Uint8Array(outputArray).buffer;
  }

  getSupportedSampleRates(): number[] {
    return nativeModule.getSupportedSampleRates();
  }

  getSupportedApplications(): string[] {
    return nativeModule.getSupportedApplications();
  }
}

export default new ExpoOpusModule();
