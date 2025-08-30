(A, B) => {
  let Q;
  switch (A.code) {
    case aA.invalid_type:
      if (A.received === U2.undefined) {
        Q = "Required";
      } else {
        Q = `Expected ${A.expected}, received ${A.received}`;
      }
      break;
    case aA.invalid_literal:
      Q = `Invalid literal value, expected ${JSON.stringify(A.expected, J6.jsonStringifyReplacer)}`;
      break;
    case aA.unrecognized_keys:
      Q = `Unrecognized key(s) in object: ${J6.joinValues(A.keys, ", ")}`;
      break;
    case aA.invalid_union:
      Q = "Invalid input";
      break;
    case aA.invalid_union_discriminator:
      Q = `Invalid discriminator value. Expected ${J6.joinValues(A.options)}`;
      break;
    case aA.invalid_enum_value:
      Q = `Invalid enum value. Expected ${J6.joinValues(A.options)}, received '${A.received}'`;
      break;
    case aA.invalid_arguments:
      Q = "Invalid function arguments";
      break;
    case aA.invalid_return_type:
      Q = "Invalid function return type";
      break;
    case aA.invalid_date:
      Q = "Invalid date";
      break;
    case aA.invalid_string:
      if (typeof A.validation === "object") {
        if ("includes" in A.validation) {
          Q = `Invalid input: must include "${A.validation.includes}"`;
          if (typeof A.validation.position === "number") {
            Q = `${Q} at one or more positions greater than or equal to ${A.validation.position}`;
          }
        } else if ("startsWith" in A.validation) {
          Q = `Invalid input: must start with "${A.validation.startsWith}"`;
        } else if ("endsWith" in A.validation) {
          Q = `Invalid input: must end with "${A.validation.endsWith}"`;
        } else {
          J6.assertNever(A.validation);
        }
      } else if (A.validation !== "regex") {
        Q = `Invalid ${A.validation}`;
      } else {
        Q = "Invalid";
      }
      break;
    case aA.too_small:
      if (A.type === "array") {
        Q = `Array must contain ${A.exact ? "exactly" : A.inclusive ? "at least" : "more than"} ${A.minimum} element(s)`;
      } else if (A.type === "string") {
        Q = `String must contain ${A.exact ? "exactly" : A.inclusive ? "at least" : "over"} ${A.minimum} character(s)`;
      } else if (A.type === "number") {
        Q = `Number must be ${A.exact ? "exactly equal to " : A.inclusive ? "greater than or equal to " : "greater than "}${A.minimum}`;
      } else if (A.type === "bigint") {
        Q = `Number must be ${A.exact ? "exactly equal to " : A.inclusive ? "greater than or equal to " : "greater than "}${A.minimum}`;
      } else if (A.type === "date") {
        Q = `Date must be ${A.exact ? "exactly equal to " : A.inclusive ? "greater than or equal to " : "greater than "}${new Date(Number(A.minimum))}`;
      } else {
        Q = "Invalid input";
      }
      break;
    case aA.too_big:
      if (A.type === "array") {
        Q = `Array must contain ${A.exact ? "exactly" : A.inclusive ? "at most" : "less than"} ${A.maximum} element(s)`;
      } else if (A.type === "string") {
        Q = `String must contain ${A.exact ? "exactly" : A.inclusive ? "at most" : "under"} ${A.maximum} character(s)`;
      } else if (A.type === "number") {
        Q = `Number must be ${A.exact ? "exactly" : A.inclusive ? "less than or equal to" : "less than"} ${A.maximum}`;
      } else if (A.type === "bigint") {
        Q = `BigInt must be ${A.exact ? "exactly" : A.inclusive ? "less than or equal to" : "less than"} ${A.maximum}`;
      } else if (A.type === "date") {
        Q = `Date must be ${A.exact ? "exactly" : A.inclusive ? "smaller than or equal to" : "smaller than"} ${new Date(Number(A.maximum))}`;
      } else {
        Q = "Invalid input";
      }
      break;
    case aA.custom:
      Q = "Invalid input";
      break;
    case aA.invalid_intersection_types:
      Q = "Intersection results could not be merged";
      break;
    case aA.not_multiple_of:
      Q = `Number must be a multiple of ${A.multipleOf}`;
      break;
    case aA.not_finite:
      Q = "Number must be finite";
      break;
    default:
      Q = B.defaultError;
      J6.assertNever(A);
  }
  return {
    message: Q
  };
}