declare const __MP_VERSION__: string;

declare module 'virtual:mp-loader' {
  const factory: (moduleArg?: object) => Promise<unknown>;
  export default factory;
}
