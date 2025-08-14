import { NativeModule, requireNativeModule } from 'expo';

import { ExpoOpusModuleEvents } from './ExpoOpus.types';

declare class ExpoOpusModule extends NativeModule<ExpoOpusModuleEvents> {
  PI: number;
  hello(): string;
  setValueAsync(value: string): Promise<void>;
}

// This call loads the native module object from the JSI.
export default requireNativeModule<ExpoOpusModule>('ExpoOpus');
