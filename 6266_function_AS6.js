function AS6(A) {
  let B = [];
  if (A.cellType !== "code") {
    B.push(`<cell_type>${A.cellType}</cell_type>`);
  }
  if (A.language !== "python" && A.cellType === "code") {
    B.push(`<language>${A.language}</language>`);
  }
  return {
    text: `<cell id="${A.cell_id}">${B.join("")}${A.source}</cell id="${A.cell_id}">`,
    type: "text"
  };
}