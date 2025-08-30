(l88, hYA) => {
  function G79(A) {
    return {
      name: "Mojolicious",
      subLanguage: "xml",
      contains: [{
        className: "meta",
        begin: "^__(END|DATA)__$"
      }, {
        begin: "^\\s*%{1,2}={0,2}",
        end: "$",
        subLanguage: "perl"
      }, {
        begin: "<%{1,2}={0,2}",
        end: "={0,1}%>",
        subLanguage: "perl",
        excludeBegin: true,
        excludeEnd: true
      }]
    };
  }
  hYA.exports = G79;
}