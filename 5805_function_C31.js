(A, B) => qK6(A, B).then(Q => {
  if (Q.length) {
    return JSON.parse(Q);
  }
  return {};
})