function UFA(A, B) {
  let Q = B.target === "openAi";
  let Z = {
    type: "object",
    properties: {}
  };
  let G = [];
  let Y = A.shape();
  for (let W in Y) {
    let J = Y[W];
    if (J === undefined || J._def === undefined) {
      continue;
    }
    let X = XY9(J);
    if (X && Q) {
      if (J instanceof Wz) {
        J = J._def.innerType;
      }
      if (!J.isNullable()) {
        J = J.nullable();
      }
      X = false;
    }
    let F = C9(J._def, {
      ...B,
      currentPath: [...B.currentPath, "properties", W],
      propertyPath: [...B.currentPath, "properties", W]
    });
    if (F === undefined) {
      continue;
    }
    Z.properties[W] = F;
    if (!X) {
      G.push(W);
    }
  }
  if (G.length) {
    Z.required = G;
  }
  let I = JY9(A, B);
  if (I !== undefined) {
    Z.additionalProperties = I;
  }
  return Z;
}