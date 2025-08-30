(A, B) => {
  if (A.yogaNode) {
    let Q = new Q71({
      width: A.yogaNode.getComputedWidth(),
      height: A.yogaNode.getComputedHeight()
    });
    bI0(A, Q, {
      skipStaticElements: true,
      theme: B
    });
    let Z;
    if (A.staticNode?.yogaNode) {
      Z = new Q71({
        width: A.staticNode.yogaNode.getComputedWidth(),
        height: A.staticNode.yogaNode.getComputedHeight()
      });
      bI0(A.staticNode, Z, {
        skipStaticElements: false,
        theme: B
      });
    }
    let {
      output: G,
      height: Y
    } = Q.get();
    return {
      output: G,
      outputHeight: Y,
      staticOutput: Z ? `${Z.get().output}
` : ""
    };
  }
  return {
    output: "",
    outputHeight: 0,
    staticOutput: ""
  };
}