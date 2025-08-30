function Nj6(A) {
  var B = A.endsWith(`
`);
  var Q = A.split(`
`).map(function (Z) {
    return `${Z}
`;
  });
  if (B) {
    Q.pop();
  } else {
    Q.push(Q.pop().slice(0, -1));
  }
  return Q;
}