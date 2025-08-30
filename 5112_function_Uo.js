function Uo(A, B) {
  M1().writeFileSync(A, B.join(`
`), {
    encoding: "utf8",
    flush: true
  });
}