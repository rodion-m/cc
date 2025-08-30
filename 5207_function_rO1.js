A => {
  let B = {
    nodeName: A,
    style: {},
    attributes: {},
    childNodes: [],
    parentNode: undefined,
    yogaNode: A === "ink-virtual-text" ? undefined : cO1.Node.create()
  };
  if (A === "ink-text") {
    B.yogaNode?.setMeasureFunc(jt4.bind(null, B));
  }
  return B;
}