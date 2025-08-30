async function hM5(A) {
  let B = M1();
  if (!B.existsSync($T0)) {
    B.mkdirSync($T0);
  }
  let Q = i2();
  let Z = LmB($T0, `${Q}.md`);
  if (!B.existsSync(Z)) {
    let I = await WPB();
    B.writeFileSync(Z, I, {
      encoding: "utf-8",
      flush: false
    });
  }
  let G = m6.call({
    file_path: Z
  }, A);
  let Y = "";
  for await (let I of G) {
    if (I.type === "result") {
      let W = I.data;
      if (W.type === "text") {
        Y = W.file.content;
      }
    }
  }
  return {
    memoryPath: Z,
    currentMemory: Y
  };
}