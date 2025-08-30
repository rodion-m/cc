(N88, mGA) => {
  function $89(A) {
    return {
      name: "Julia REPL",
      contains: [{
        className: "meta",
        begin: /^julia>/,
        relevance: 10,
        starts: {
          end: /^(?![ ]{6})/,
          subLanguage: "julia"
        },
        aliases: ["jldoctest"]
      }]
    };
  }
  mGA.exports = $89;
}