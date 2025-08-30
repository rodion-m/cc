($88, vGA) => {
  function C89(A) {
    let Q = {
      className: "params",
      begin: /\(/,
      end: /\)/,
      contains: [{
        begin: /[\w-]+ *=/,
        returnBegin: true,
        relevance: 0,
        contains: [{
          className: "attr",
          begin: /[\w-]+/
        }]
      }],
      relevance: 0
    };
    let Z = {
      className: "function",
      begin: /:[\w\-.]+/,
      relevance: 0
    };
    let G = {
      className: "string",
      begin: /\B([\/.])[\w\-.\/=]+/
    };
    let Y = {
      className: "params",
      begin: /--[\w\-=\/]+/
    };
    return {
      name: "JBoss CLI",
      aliases: ["wildfly-cli"],
      keywords: {
        $pattern: "[a-z-]+",
        keyword: "alias batch cd clear command connect connection-factory connection-info data-source deploy deployment-info deployment-overlay echo echo-dmr help history if jdbc-driver-info jms-queue|20 jms-topic|20 ls patch pwd quit read-attribute read-operation reload rollout-plan run-batch set shutdown try unalias undeploy unset version xa-data-source",
        literal: "true false"
      },
      contains: [A.HASH_COMMENT_MODE, A.QUOTE_STRING_MODE, Y, Z, G, Q]
    };
  }
  vGA.exports = C89;
}