(R88, sGA) => {
  function R89(A) {
    return {
      name: "LDIF",
      contains: [{
        className: "attribute",
        begin: "^dn",
        end: ": ",
        excludeEnd: true,
        starts: {
          end: "$",
          relevance: 0
        },
        relevance: 10
      }, {
        className: "attribute",
        begin: "^\\w",
        end: ": ",
        excludeEnd: true,
        starts: {
          end: "$",
          relevance: 0
        }
      }, {
        className: "literal",
        begin: "^-",
        end: "$"
      }, A.HASH_COMMENT_MODE]
    };
  }
  sGA.exports = R89;
}