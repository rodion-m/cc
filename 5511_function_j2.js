function _j2(A) {
  return function (B) {
    return (new Map(A).get(B) ?? (() => {}))(B);
  };
}