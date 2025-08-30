function vz1(A, B) {
  let Q = {
    type: "string"
  };
  if (A.checks) {
    for (let Z of A.checks) {
      switch (Z.kind) {
        case "min":
          o6(Q, "minLength", typeof Q.minLength === "number" ? Math.max(Q.minLength, Z.value) : Z.value, Z.message, B);
          break;
        case "max":
          o6(Q, "maxLength", typeof Q.maxLength === "number" ? Math.min(Q.maxLength, Z.value) : Z.value, Z.message, B);
          break;
        case "email":
          switch (B.emailStrategy) {
            case "format:email":
              T$(Q, "email", Z.message, B);
              break;
            case "format:idn-email":
              T$(Q, "idn-email", Z.message, B);
              break;
            case "pattern:zod":
              aF(Q, R$.email, Z.message, B);
              break;
          }
          break;
        case "url":
          T$(Q, "uri", Z.message, B);
          break;
        case "uuid":
          T$(Q, "uuid", Z.message, B);
          break;
        case "regex":
          aF(Q, Z.regex, Z.message, B);
          break;
        case "cuid":
          aF(Q, R$.cuid, Z.message, B);
          break;
        case "cuid2":
          aF(Q, R$.cuid2, Z.message, B);
          break;
        case "startsWith":
          aF(Q, RegExp(`^${Bo1(Z.value, B)}`), Z.message, B);
          break;
        case "endsWith":
          aF(Q, RegExp(`${Bo1(Z.value, B)}$`), Z.message, B);
          break;
        case "datetime":
          T$(Q, "date-time", Z.message, B);
          break;
        case "date":
          T$(Q, "date", Z.message, B);
          break;
        case "time":
          T$(Q, "time", Z.message, B);
          break;
        case "duration":
          T$(Q, "duration", Z.message, B);
          break;
        case "length":
          o6(Q, "minLength", typeof Q.minLength === "number" ? Math.max(Q.minLength, Z.value) : Z.value, Z.message, B);
          o6(Q, "maxLength", typeof Q.maxLength === "number" ? Math.min(Q.maxLength, Z.value) : Z.value, Z.message, B);
          break;
        case "includes":
          {
            aF(Q, RegExp(Bo1(Z.value, B)), Z.message, B);
            break;
          }
        case "ip":
          {
            if (Z.version !== "v6") {
              T$(Q, "ipv4", Z.message, B);
            }
            if (Z.version !== "v4") {
              T$(Q, "ipv6", Z.message, B);
            }
            break;
          }
        case "base64url":
          aF(Q, R$.base64url, Z.message, B);
          break;
        case "jwt":
          aF(Q, R$.jwt, Z.message, B);
          break;
        case "cidr":
          {
            if (Z.version !== "v6") {
              aF(Q, R$.ipv4Cidr, Z.message, B);
            }
            if (Z.version !== "v4") {
              aF(Q, R$.ipv6Cidr, Z.message, B);
            }
            break;
          }
        case "emoji":
          aF(Q, R$.emoji(), Z.message, B);
          break;
        case "ulid":
          {
            aF(Q, R$.ulid, Z.message, B);
            break;
          }
        case "base64":
          {
            switch (B.base64Strategy) {
              case "format:binary":
                {
                  T$(Q, "binary", Z.message, B);
                  break;
                }
              case "contentEncoding:base64":
                {
                  o6(Q, "contentEncoding", "base64", Z.message, B);
                  break;
                }
              case "pattern:zod":
                {
                  aF(Q, R$.base64, Z.message, B);
                  break;
                }
            }
            break;
          }
        case "nanoid":
          aF(Q, R$.nanoid, Z.message, B);
        case "toLowerCase":
        case "toUpperCase":
        case "trim":
          break;
        default:
          (G => {})(Z);
      }
    }
  }
  return Q;
}