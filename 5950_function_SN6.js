function SN6(A, B) {
  let Z = B ? `

Note: The complete bash output is available at ${B}. You can use Read or Grep tools to search for specific information not included in this summary.` : "";
  return `[Summarized output]
${A}${Z}`;
}