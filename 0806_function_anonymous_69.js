_v0 => {
  Object.defineProperty(_v0, "__esModule", {
    value: true
  });
  _v0._getStorageKey = _v0._getUserStorageKey = undefined;
  var yv0 = Hl();
  function kv0(A, B, Q) {
    if (Q) {
      return Q(A, B);
    }
    let G = B && B.customIDs ? B.customIDs : {};
    let Y = [`uid:${B?.userID ?? ""}`, `cids:${Object.keys(G).sort((I, W) => I.localeCompare(W)).map(I => `${I}-${G[I]}`).join(",")}`, `k:${A}`];
    return yv0._DJB2(Y.join("|"));
  }
  _v0._getUserStorageKey = kv0;
  function p9Q(A, B, Q) {
    if (B) {
      return kv0(A, B, Q);
    }
    return yv0._DJB2(`k:${A}`);
  }
  _v0._getStorageKey = p9Q;
}