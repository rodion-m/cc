mapToolResultToToolResultBlockParam(A, B) {
    let {
      query: Q,
      results: Z
    } = A;
    let G = `Web search results for query: "${Q}"

`;
    Z.forEach(Y => {
      if (typeof Y === "string") {
        G += `${Y}

`;
      } else if (Y.content.length > 0) {
        G += `Links: ${JSON.stringify(Y.content)}

`;
      } else {
        G += `No links found.

`;
      }
    });
    return {
      tool_use_id: B,
      type: "tool_result",
      content: G.trim()
    };
  }