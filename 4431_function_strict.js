strict(A) {
    BQ.errToObj;
    return new mZ({
      ...this._def,
      unknownKeys: "strict",
      ...(A !== undefined ? {
        errorMap: (B, Q) => {
          let Z = this._def.errorMap?.(B, Q).message ?? Q.defaultError;
          if (B.code === "unrecognized_keys") {
            return {
              message: BQ.errToObj(A).message ?? Z
            };
          }
          return {
            message: Z
          };
        }
      } : {})
    });
  }