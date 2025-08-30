function zF(A) {
  let B = false;
  return A.flatMap(Q => {
    switch (Q.type) {
      case "assistant":
        B = B || Q.message.content.length > 1;
        return Q.message.content.map(Z => {
          let G = B ? ux() : Q.uuid;
          return {
            type: "assistant",
            timestamp: new Date().toISOString(),
            message: {
              ...Q.message,
              content: [Z]
            },
            isMeta: Q.isMeta,
            requestId: Q.requestId,
            uuid: G
          };
        });
      case "attachment":
        return [Q];
      case "progress":
        return [Q];
      case "system":
        return [Q];
      case "user":
        {
          if (typeof Q.message.content === "string") {
            let Z = B ? ux() : Q.uuid;
            return [{
              ...Q,
              uuid: Z,
              message: {
                ...Q.message,
                content: [{
                  type: "text",
                  text: Q.message.content
                }]
              }
            }];
          }
          B = B || Q.message.content.length > 1;
          return Q.message.content.map(Z => ({
            ...sA({
              content: [Z],
              toolUseResult: Q.toolUseResult,
              isMeta: Q.isMeta,
              isVisibleInTranscriptOnly: Q.isVisibleInTranscriptOnly
            }),
            uuid: B ? ux() : Q.uuid
          }));
        }
    }
  });
}