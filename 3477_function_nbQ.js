() => {
  let A = new Date();
  return `${NK1(A.getHours(), 2)}:${NK1(A.getMinutes(), 2)}:${NK1(A.getSeconds(), 2)}.${NK1(A.getMilliseconds(), 3)}`;
}