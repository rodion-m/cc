listitem(A) {
    let B = "";
    if (A.task) {
      let Q = this.checkbox({
        checked: !!A.checked
      });
      if (A.loose) {
        if (A.tokens[0]?.type === "paragraph") {
          A.tokens[0].text = Q + " " + A.tokens[0].text;
          if (A.tokens[0].tokens && A.tokens[0].tokens.length > 0 && A.tokens[0].tokens[0].type === "text") {
            A.tokens[0].tokens[0].text = Q + " " + zM(A.tokens[0].tokens[0].text);
            A.tokens[0].tokens[0].escaped = true;
          }
        } else {
          A.tokens.unshift({
            type: "text",
            raw: Q + " ",
            text: Q + " ",
            escaped: true
          });
        }
      } else {
        B += Q + " ";
      }
    }
    B += this.parser.parse(A.tokens, !!A.loose);
    return `<li>${B}</li>
`;
  }