function yQ6() {
  if (typeof navigator === "undefined" || !navigator) {
    return null;
  }
  let A = [{
    key: "edge",
    pattern: /Edge(?:\W+(\d+)\.(\d+)(?:\.(\d+))?)?/
  }, {
    key: "ie",
    pattern: /MSIE(?:\W+(\d+)\.(\d+)(?:\.(\d+))?)?/
  }, {
    key: "ie",
    pattern: /Trident(?:.*rv\:(\d+)\.(\d+)(?:\.(\d+))?)?/
  }, {
    key: "chrome",
    pattern: /Chrome(?:\W+(\d+)\.(\d+)(?:\.(\d+))?)?/
  }, {
    key: "firefox",
    pattern: /Firefox(?:\W+(\d+)\.(\d+)(?:\.(\d+))?)?/
  }, {
    key: "safari",
    pattern: /(?:Version\W+(\d+)\.(\d+)(?:\.(\d+))?)?(?:\W+Mobile\S*)?\W+Safari/
  }];
  for (let {
    key: B,
    pattern: Q
  } of A) {
    let Z = Q.exec(navigator.userAgent);
    if (Z) {
      let G = Z[1] || 0;
      let Y = Z[2] || 0;
      let I = Z[3] || 0;
      return {
        browser: B,
        version: `${G}.${Y}.${I}`
      };
    }
  }
  return null;
}