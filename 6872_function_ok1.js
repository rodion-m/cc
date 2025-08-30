async function ok1(A, B) {
  return {
    name: A.name,
    description: await A.prompt({
      getToolPermissionContext: B.getToolPermissionContext,
      tools: B.tools
    }),
    input_schema: "inputJSONSchema" in A && A.inputJSONSchema ? A.inputJSONSchema : Vh(A.inputSchema)
  };
}