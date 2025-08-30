(m58, wZA) => {
  function X59(A) {
    return {
      name: "ERB",
      subLanguage: "xml",
      contains: [A.COMMENT("<%#", "%>"), {
        begin: "<%[%=-]?",
        end: "[%-]?%>",
        subLanguage: "ruby",
        excludeBegin: true,
        excludeEnd: true
      }]
    };
  }
  wZA.exports = X59;
}