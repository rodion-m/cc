A => {
  if (A instanceof Ti) {
    return jR(A.schema);
  } else if (A instanceof q$) {
    return jR(A.innerType());
  } else if (A instanceof Pi) {
    return [A.value];
  } else if (A instanceof jy) {
    return A.options;
  } else if (A instanceof Si) {
    return J6.objectValues(A.enum);
  } else if (A instanceof ji) {
    return jR(A._def.innerType);
  } else if (A instanceof Li) {
    return [undefined];
  } else if (A instanceof Mi) {
    return [null];
  } else if (A instanceof Wz) {
    return [undefined, ...jR(A.unwrap())];
  } else if (A instanceof yR) {
    return [null, ...jR(A.unwrap())];
  } else if (A instanceof Uz1) {
    return jR(A.unwrap());
  } else if (A instanceof ki) {
    return jR(A.unwrap());
  } else if (A instanceof yi) {
    return jR(A._def.innerType);
  } else {
    return [];
  }
}