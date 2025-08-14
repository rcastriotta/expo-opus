// Reexport the native module. On web, it will be resolved to ExpoOpusModule.web.ts
// and on native platforms to ExpoOpusModule.ts
export { default } from './ExpoOpusModule';
export { default as ExpoOpusView } from './ExpoOpusView';
export * from  './ExpoOpus.types';
