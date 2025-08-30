"~validate"(A) {
    let B = {
      common: {
        issues: [],
        async: !!this["~standard"].async
      },
      path: [],
      schemaErrorMap: this._def.errorMap,
      parent: null,
      data: A,
      parsedType: DN(A)
    };
    if (!this["~standard"].async) {
      try {
        let Q = this._parseSync({
          data: A,
          path: [],
          parent: B
        });
        if (Ry(Q)) {
          return {
            value: Q.value
          };
        } else {
          return {
            issues: B.common.issues
          };
        }
      } catch (Q) {
        if (Q?.message?.toLowerCase()?.includes("encountered")) {
          this["~standard"].async = true;
        }
        B.common = {
          issues: [],
          async: true
        };
      }
    }
    return this._parseAsync({
      data: A,
      path: [],
      parent: B
    }).then(Q => Ry(Q) ? {
      value: Q.value
    } : {
      issues: B.common.issues
    });
  }