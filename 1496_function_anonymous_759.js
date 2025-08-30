(Y38, SJA) => {
  function AZ9(A) {
    return {
      name: "VBScript in HTML",
      subLanguage: "xml",
      contains: [{
        begin: "<%",
        end: "%>",
        subLanguage: "vbscript"
      }]
    };
  }
  SJA.exports = AZ9;
}