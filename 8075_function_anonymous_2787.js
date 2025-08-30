async A => {
  let B = D9();
  let Q = Date.now();
  let Z = B.exampleFilesGeneratedAt ?? 0;
  let G = 604800000;
  if (Q - Z > 604800000) {
    B.exampleFiles = [];
  }
  if (!B.exampleFiles?.length) {
    cO5(A).then(I => {
      if (I.length) {
        u8({
          ...D9(),
          exampleFiles: I,
          exampleFilesGeneratedAt: Date.now()
        });
      }
    });
  }
  let Y = B.exampleFiles?.length ? ab(B.exampleFiles) : "<filepath>";
  return ["fix lint errors", "fix typecheck errors", `how does ${Y} work?`, `refactor ${Y}`, "how do I log an error?", `edit ${Y} to...`, `write a test for ${Y}`, "create a util logging.py that..."];
}