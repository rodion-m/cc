function wj6(A, B) {
  if (!A) {
    return;
  }
  if (typeof A === "string") {
    return Ez0(A, B);
  }
  var Q = Object.prototype.toString.call(A).slice(8, -1);
  if (Q === "Object" && A.constructor) {
    Q = A.constructor.name;
  }
  if (Q === "Map" || Q === "Set") {
    return Array.from(A);
  }
  if (Q === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Q)) {
    return Ez0(A, B);
  }
}