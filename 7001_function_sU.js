function sU({
  content: A,
  usage: B
}) {
  return eQB({
    content: typeof A === "string" ? [{
      type: "text",
      text: A === "" ? XH : A
    }] : A,
    usage: B
  });
}