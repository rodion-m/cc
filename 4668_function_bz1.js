function bz1(A, B) {
  if (B.target === "openAi") {
    console.warn("Warning: OpenAI may not support records in schemas! Try an array of key-value pairs instead.");
  }
  if (B.target === "openApi3" && A.keyType?._def.typeName === eA.ZodEnum) {
    return {
      type: "object",
      required: A.keyType._def.values,
      properties: A.keyType._def.values.reduce((Z, G) => ({
        ...Z,
        [G]: C9(A.valueType._def, {
          ...B,
          currentPath: [...B.currentPath, "properties", G]
        }) ?? {}
      }), {}),
      additionalProperties: B.rejectedAdditionalProperties
    };
  }
  let Q = {
    type: "object",
    additionalProperties: C9(A.valueType._def, {
      ...B,
      currentPath: [...B.currentPath, "additionalProperties"]
    }) ?? B.allowedAdditionalProperties
  };
  if (B.target === "openApi3") {
    return Q;
  }
  if (A.keyType?._def.typeName === eA.ZodString && A.keyType._def.checks?.length) {
    let {
      type: Z,
      ...G
    } = vz1(A.keyType._def, B);
    return {
      ...Q,
      propertyNames: G
    };
  } else if (A.keyType?._def.typeName === eA.ZodEnum) {
    return {
      ...Q,
      propertyNames: {
        enum: A.keyType._def.values
      }
    };
  } else if (A.keyType?._def.typeName === eA.ZodBranded && A.keyType._def.type._def.typeName === eA.ZodString && A.keyType._def.type._def.checks?.length) {
    let {
      type: Z,
      ...G
    } = xz1(A.keyType._def, B);
    return {
      ...Q,
      propertyNames: G
    };
  }
  return Q;
}