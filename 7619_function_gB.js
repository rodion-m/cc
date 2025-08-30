async function $gB(A) {
  if (A.source === "pluginHook") {
    throw new Error("Plugin hooks cannot be removed through settings. Disable the plugin instead.");
  }
  let Q = ($G(A.source) ?? {}).hooks ?? {};
  let G = (Q[A.event] ?? []).map(I => {
    if (I.matcher === A.matcher) {
      let W = I.hooks.filter(J => J.command !== A.config.command);
      if (W.length > 0) {
        return {
          ...I,
          hooks: W
        };
      } else {
        return null;
      }
    }
    return I;
  }).filter(I => I !== null);
  let Y = {
    ...Q,
    [A.event]: G
  };
  if (Y[A.event]?.length === 0) {
    delete Y[A.event];
  }
  y4(A.source, {
    hooks: Object.keys(Y).length > 0 ? Y : undefined
  });
  ZG1();
}