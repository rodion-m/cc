function rW0(...A) {
  let B = globalThis.ReadableStream;
  if (typeof B === "undefined") {
    throw new Error("`ReadableStream` is not defined as a global; You will need to polyfill it, `globalThis.ReadableStream = ReadableStream`");
  }
  return new B(...A);
}