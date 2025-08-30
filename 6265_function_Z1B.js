function Z1B(A, B, Q, Z) {
  let G = A.id ?? `cell-${B}`;
  let Y = {
    cellType: A.cell_type,
    source: Array.isArray(A.source) ? A.source.join("") : A.source,
    execution_count: A.cell_type === "code" ? A.execution_count || undefined : undefined,
    cell_id: G
  };
  if (A.cell_type === "code") {
    Y.language = Q;
  }
  if (A.cell_type === "code" && A.outputs?.length) {
    let I = A.outputs.map(eP6);
    if (!Z && JSON.stringify(I).length > 10000) {
      Y.outputs = [{
        output_type: "stream",
        text: `Outputs are too large to include. Use ${I7} with: cat <notebook_path> | jq '.cells[${B}].outputs'`
      }];
    } else {
      Y.outputs = I;
    }
  }
  return Y;
}