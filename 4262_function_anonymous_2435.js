function (A) {
  A.errToObj = B => typeof B === "string" ? {
    message: B
  } : B || {};
  A.toString = B => typeof B === "string" ? B : B?.message;
}