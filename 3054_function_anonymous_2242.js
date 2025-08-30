function (A) {
  var B = [];
  if (A.charCodeAt(0) === 46) {
    B.push("");
  }
  A.replace(NoB, function (Q, Z, G, Y) {
    B.push(G ? Y.replace(LoB, "$1") : Z || Q);
  });
  return B;
}