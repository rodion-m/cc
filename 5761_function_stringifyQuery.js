stringifyQuery(A) {
    return Object.entries(A).filter(([B, Q]) => typeof Q !== "undefined").map(([B, Q]) => {
      if (typeof Q === "string" || typeof Q === "number" || typeof Q === "boolean") {
        return `${encodeURIComponent(B)}=${encodeURIComponent(Q)}`;
      }
      if (Q === null) {
        return `${encodeURIComponent(B)}=`;
      }
      throw new LQ(`Cannot stringify type ${typeof Q}; Expected string, number, boolean, or null. If you need to pass nested query parameters, you can manually encode them, e.g. { query: { 'foo[key1]': value1, 'foo[key2]': value2 } }, and please open a GitHub issue requesting better support for your use case.`);
    }).join("&");
  }