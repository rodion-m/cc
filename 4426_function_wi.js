function wi(A) {
  if (A instanceof mZ) {
    let B = {};
    for (let Q in A.shape) {
      let Z = A.shape[Q];
      B[Q] = Wz.create(wi(Z));
    }
    return new mZ({
      ...A._def,
      shape: () => B
    });
  } else if (A instanceof $$) {
    return new $$({
      ...A._def,
      type: wi(A.element)
    });
  } else if (A instanceof Wz) {
    return Wz.create(wi(A.unwrap()));
  } else if (A instanceof yR) {
    return yR.create(wi(A.unwrap()));
  } else if (A instanceof UN) {
    return UN.create(A.items.map(B => wi(B)));
  } else {
    return A;
  }
}