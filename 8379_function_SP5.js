function SP5(A) {
  let B = new Set([...A.values()].map(Q => Q.parentUuid).filter(Q => Q !== null));
  return [...A.values()].filter(Q => !B.has(Q.uuid));
}