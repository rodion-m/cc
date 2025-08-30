function XQB(A, B) {
  switch (A.type) {
    case "text":
      return [{
        type: "text",
        text: A.text
      }];
    case "image":
      return [{
        type: "image",
        source: {
          data: String(A.data),
          media_type: A.mimeType || "image/jpeg",
          type: "base64"
        }
      }];
    case "resource":
      {
        let Q = A.resource;
        let Z = `[Resource from ${B} at ${Q.uri}] `;
        if ("text" in Q) {
          return [{
            type: "text",
            text: `${Z}${Q.text}`
          }];
        } else if ("blob" in Q) {
          if (hv6.has(Q.mimeType ?? "")) {
            let Y = [];
            if (Z) {
              Y.push({
                type: "text",
                text: Z
              });
            }
            Y.push({
              type: "image",
              source: {
                data: Q.blob,
                media_type: Q.mimeType || "image/jpeg",
                type: "base64"
              }
            });
            return Y;
          } else {
            return [{
              type: "text",
              text: `${Z}Base64 data (${Q.mimeType || "unknown type"}) ${Q.blob}`
            }];
          }
        }
        return [];
      }
    case "resource_link":
      {
        let Q = A;
        let Z = `[Resource link: ${Q.name}] ${Q.uri}`;
        if (Q.description) {
          Z += ` (${Q.description})`;
        }
        return [{
          type: "text",
          text: Z
        }];
      }
    default:
      return [];
  }
}