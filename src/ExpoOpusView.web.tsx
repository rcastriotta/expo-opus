import * as React from 'react';

import { ExpoOpusViewProps } from './ExpoOpus.types';

export default function ExpoOpusView(props: ExpoOpusViewProps) {
  return (
    <div>
      <iframe
        style={{ flex: 1 }}
        src={props.url}
        onLoad={() => props.onLoad({ nativeEvent: { url: props.url } })}
      />
    </div>
  );
}
