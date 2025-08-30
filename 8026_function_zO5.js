function zO5(A) {
  return A.type === "result" && Array.isArray(A.data) && A.data[0]?.type === "text" && A.data[0].text === "FILE_SAVED" && typeof A.data[1].text === "string";
}