_g0 => {
  Object.defineProperty(_g0, "__esModule", {
    value: true
  });
  function SGQ(A) {
    if (!A) {
      return {};
    }
    let B = A.match(/^(([^:/?#]+):)?(\/\/([^/?#]*))?([^?#]*)(\?([^#]*))?(#(.*))?$/);
    if (!B) {
      return {};
    }
    let Q = B[6] || "";
    let Z = B[8] || "";
    return {
      host: B[4],
      path: B[5],
      protocol: B[2],
      search: Q,
      hash: Z,
      relative: B[5] + Q + Z
    };
  }
  function jGQ(A) {
    return A.split(/[\?#]/, 1)[0];
  }
  function yGQ(A) {
    return A.split(/\\?\//).filter(B => B.length > 0 && B !== ",").length;
  }
  function kGQ(A) {
    let {
      protocol: B,
      host: Q,
      path: Z
    } = A;
    let G = Q && Q.replace(/^.*@/, "[filtered]:[filtered]@").replace(/(:80)$/, "").replace(/(:443)$/, "") || "";
    return `${B ? `${B}://` : ""}${G}${Z}`;
  }
  _g0.getNumberOfUrlSegments = yGQ;
  _g0.getSanitizedUrlString = kGQ;
  _g0.parseUrl = SGQ;
  _g0.stripUrlQueryAndFragment = jGQ;
}