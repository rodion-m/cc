function QM5(A) {
  let B = A.getFullYear();
  let Q = String(A.getMonth() + 1).padStart(2, "0");
  let Z = String(A.getDate()).padStart(2, "0");
  let G = String(A.getHours()).padStart(2, "0");
  let Y = String(A.getMinutes()).padStart(2, "0");
  let I = String(A.getSeconds()).padStart(2, "0");
  return `${B}-${Q}-${Z}-${G}${Y}${I}`;
}