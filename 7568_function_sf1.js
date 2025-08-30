function sf1({
  ruleValue: A
}) {
  switch (A.toolName) {
    case yQ.name:
      if (A.ruleContent) {
        if (A.ruleContent.endsWith(":*")) {
          return bV.createElement(O, {
            color: "secondaryText"
          }, "Any Bash command starting with", " ", bV.createElement(O, {
            bold: true
          }, A.ruleContent.slice(0, -2)));
        } else {
          return bV.createElement(O, {
            color: "secondaryText"
          }, "The Bash command ", bV.createElement(O, {
            bold: true
          }, A.ruleContent));
        }
      } else {
        return bV.createElement(O, {
          color: "secondaryText"
        }, "Any Bash command");
      }
    default:
      if (!A.ruleContent) {
        return bV.createElement(O, {
          color: "secondaryText"
        }, "Any use of the ", bV.createElement(O, {
          bold: true
        }, A.toolName), " tool");
      } else {
        return null;
      }
  }
}