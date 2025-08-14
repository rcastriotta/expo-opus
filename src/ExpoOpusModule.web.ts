import { registerWebModule, NativeModule } from 'expo';

import { ExpoOpusModuleEvents } from './ExpoOpus.types';

class ExpoOpusModule extends NativeModule<ExpoOpusModuleEvents> {
  PI = Math.PI;
  async setValueAsync(value: string): Promise<void> {
    this.emit('onChange', { value });
  }
  hello() {
    return 'Hello world! 👋';
  }
}

export default registerWebModule(ExpoOpusModule, 'ExpoOpusModule');
