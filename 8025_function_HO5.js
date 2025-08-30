function HO5(A) {
  return A.type === "result" && Array.isArray(A.data) && typeof A.data[0] === "object" && A.data[0] !== null && "type" in A.data[0] && A.data[0].type === "text" && "text" in A.data[0] && A.data[0].text === "DIFF_REJECTED";
}