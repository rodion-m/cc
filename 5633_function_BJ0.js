() => {
  if (typeof File === "undefined") {
    let {
      process: A
    } = globalThis;
    let B = typeof A?.versions?.node === "string" && parseInt(A.versions.node.split(".")) < 20;
    throw new Error("`File` is not defined as a global, which is required for file uploads." + (B ? " Update to Node 20 LTS or newer, or set `globalThis.File` to `import('node:buffer').File`." : ""));
  }
}