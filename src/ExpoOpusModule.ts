import { NativeModule, requireNativeModule } from "expo";

import { ExpoOpusModuleEvents, OpusApplication } from "./ExpoOpus.types";

declare class ExpoOpusModule extends NativeModule<ExpoOpusModuleEvents> {
  encode(
    pcmData: ArrayBuffer,
    sampleRate: number,
    channels: number,
    application?: OpusApplication
  ): Promise<ArrayBuffer>;
  decode(
    opusData: ArrayBuffer,
    sampleRate: number,
    channels: number
  ): Promise<ArrayBuffer>;
  getSupportedSampleRates(): number[];
  getSupportedApplications(): string[];
}

// This call loads the native module object from the JSI.
export default requireNativeModule<ExpoOpusModule>("ExpoOpus");
