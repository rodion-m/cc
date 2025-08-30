function X4(A) {
  if (!A) {
    return {};
  }
  let {
    errorMap: B,
    invalid_type_error: Q,
    required_error: Z,
    description: G
  } = A;
  if (B && (Q || Z)) {
    throw new Error(`Can't use "invalid_type_error" or "required_error" in conjunction with custom error map.`);
  }
  if (B) {
    return {
      errorMap: B,
      description: G
    };
  }
  return {
    errorMap: (I, W) => {
      let {
        message: J
      } = A;
      if (I.code === "invalid_enum_value") {
        return {
          message: J ?? W.defaultError
        };
      }
      if (typeof W.data === "undefined") {
        return {
          message: J ?? Z ?? W.defaultError
        };
      }
      if (I.code !== "invalid_type") {
        return {
          message: W.defaultError
        };
      }
      return {
        message: J ?? Q ?? W.defaultError
      };
    },
    description: G
  };
}