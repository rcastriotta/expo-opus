import { requireNativeView } from 'expo';
import * as React from 'react';

import { ExpoOpusViewProps } from './ExpoOpus.types';

const NativeView: React.ComponentType<ExpoOpusViewProps> =
  requireNativeView('ExpoOpus');

export default function ExpoOpusView(props: ExpoOpusViewProps) {
  return <NativeView {...props} />;
}
