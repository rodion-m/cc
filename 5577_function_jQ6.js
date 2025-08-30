() => {
  let A = SQ6();
  if (A === "deno") {
    return {
      "X-Stainless-Lang": "js",
      "X-Stainless-Package-Version": l_,
      "X-Stainless-OS": Vy2(Deno.build.os),
      "X-Stainless-Arch": Fy2(Deno.build.arch),
      "X-Stainless-Runtime": "deno",
      "X-Stainless-Runtime-Version": typeof Deno.version === "string" ? Deno.version : Deno.version?.deno ?? "unknown"
    };
  }
  if (typeof EdgeRuntime !== "undefined") {
    return {
      "X-Stainless-Lang": "js",
      "X-Stainless-Package-Version": l_,
      "X-Stainless-OS": "Unknown",
      "X-Stainless-Arch": `other:${EdgeRuntime}`,
      "X-Stainless-Runtime": "edge",
      "X-Stainless-Runtime-Version": globalThis.process.version
    };
  }
  if (A === "node") {
    return {
      "X-Stainless-Lang": "js",
      "X-Stainless-Package-Version": l_,
      "X-Stainless-OS": Vy2(globalThis.process.platform ?? "unknown"),
      "X-Stainless-Arch": Fy2(globalThis.process.arch ?? "unknown"),
      "X-Stainless-Runtime": "node",
      "X-Stainless-Runtime-Version": globalThis.process.version ?? "unknown"
    };
  }
  let B = yQ6();
  if (B) {
    return {
      "X-Stainless-Lang": "js",
      "X-Stainless-Package-Version": l_,
      "X-Stainless-OS": "Unknown",
      "X-Stainless-Arch": "unknown",
      "X-Stainless-Runtime": `browser:${B.browser}`,
      "X-Stainless-Runtime-Version": B.version
    };
  }
  return {
    "X-Stainless-Lang": "js",
    "X-Stainless-Package-Version": l_,
    "X-Stainless-OS": "Unknown",
    "X-Stainless-Arch": "unknown",
    "X-Stainless-Runtime": "unknown",
    "X-Stainless-Runtime-Version": "unknown"
  };
}