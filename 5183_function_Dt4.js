function Dt4(A) {
  if (!Number.isSafeInteger(A)) {
    throw new TypeError(`Expected a code point, got \`${typeof A}\`.`);
  }
}