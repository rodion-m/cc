A => {
  let B = rXA(A);
  let Q = B.name !== undefined ? [...B.basePath, B.definitionPath, B.name] : B.basePath;
  return {
    ...B,
    currentPath: Q,
    propertyPath: undefined,
    seen: new Map(Object.entries(B.definitions).map(([Z, G]) => [G._def, {
      def: G._def,
      path: [...B.basePath, B.definitionPath, Z],
      jsonSchema: undefined
    }]))
  };
}