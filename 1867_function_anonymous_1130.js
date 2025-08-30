(wN8, U22) => {
  var {
    defineProperty: yq1,
    getOwnPropertyDescriptor: FF4,
    getOwnPropertyNames: VF4
  } = Object;
  var KF4 = Object.prototype.hasOwnProperty;
  var Ps = (A, B) => yq1(A, "name", {
    value: B,
    configurable: true
  });
  var HF4 = (A, B) => {
    for (var Q in B) {
      yq1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var zF4 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of VF4(B)) {
        if (!KF4.call(A, G) && G !== Q) {
          yq1(A, G, {
            get: () => B[G],
            enumerable: !(Z = FF4(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var DF4 = A => zF4(yq1({}, "__esModule", {
    value: true
  }), A);
  var X22 = {};
  HF4(X22, {
    ConditionObject: () => t7.ConditionObject,
    DeprecatedObject: () => t7.DeprecatedObject,
    EndpointError: () => t7.EndpointError,
    EndpointObject: () => t7.EndpointObject,
    EndpointObjectHeaders: () => t7.EndpointObjectHeaders,
    EndpointObjectProperties: () => t7.EndpointObjectProperties,
    EndpointParams: () => t7.EndpointParams,
    EndpointResolverOptions: () => t7.EndpointResolverOptions,
    EndpointRuleObject: () => t7.EndpointRuleObject,
    ErrorRuleObject: () => t7.ErrorRuleObject,
    EvaluateOptions: () => t7.EvaluateOptions,
    Expression: () => t7.Expression,
    FunctionArgv: () => t7.FunctionArgv,
    FunctionObject: () => t7.FunctionObject,
    FunctionReturn: () => t7.FunctionReturn,
    ParameterObject: () => t7.ParameterObject,
    ReferenceObject: () => t7.ReferenceObject,
    ReferenceRecord: () => t7.ReferenceRecord,
    RuleSetObject: () => t7.RuleSetObject,
    RuleSetRules: () => t7.RuleSetRules,
    TreeRuleObject: () => t7.TreeRuleObject,
    awsEndpointFunctions: () => C22,
    getUserAgentPrefix: () => $F4,
    isIpAddress: () => t7.isIpAddress,
    partition: () => z22,
    resolveEndpoint: () => t7.resolveEndpoint,
    setPartitionInfo: () => D22,
    useDefaultPartitionInfo: () => EF4
  });
  U22.exports = DF4(X22);
  var t7 = y3();
  var F22 = Ps((A, B = false) => {
    if (B) {
      for (let Q of A.split(".")) {
        if (!F22(Q)) {
          return false;
        }
      }
      return true;
    }
    if (!t7.isValidHostLabel(A)) {
      return false;
    }
    if (A.length < 3 || A.length > 63) {
      return false;
    }
    if (A !== A.toLowerCase()) {
      return false;
    }
    if (t7.isIpAddress(A)) {
      return false;
    }
    return true;
  }, "isVirtualHostableS3Bucket");
  var J22 = ":";
  var CF4 = "/";
  var UF4 = Ps(A => {
    let B = A.split(J22);
    if (B.length < 6) {
      return null;
    }
    let [Q, Z, G, Y, I, ...W] = B;
    if (Q !== "arn" || Z === "" || G === "" || W.join(J22) === "") {
      return null;
    }
    let J = W.map(X => X.split(CF4)).flat();
    return {
      partition: Z,
      service: G,
      region: Y,
      accountId: I,
      resourceId: J
    };
  }, "parseArn");
  var V22 = {
    partitions: [{
      id: "aws",
      outputs: {
        dnsSuffix: "amazonaws.com",
        dualStackDnsSuffix: "api.aws",
        implicitGlobalRegion: "us-east-1",
        name: "aws",
        supportsDualStack: true,
        supportsFIPS: true
      },
      regionRegex: "^(us|eu|ap|sa|ca|me|af|il|mx)\\-\\w+\\-\\d+$",
      regions: {
        "af-south-1": {
          description: "Africa (Cape Town)"
        },
        "ap-east-1": {
          description: "Asia Pacific (Hong Kong)"
        },
        "ap-east-2": {
          description: "Asia Pacific (Taipei)"
        },
        "ap-northeast-1": {
          description: "Asia Pacific (Tokyo)"
        },
        "ap-northeast-2": {
          description: "Asia Pacific (Seoul)"
        },
        "ap-northeast-3": {
          description: "Asia Pacific (Osaka)"
        },
        "ap-south-1": {
          description: "Asia Pacific (Mumbai)"
        },
        "ap-south-2": {
          description: "Asia Pacific (Hyderabad)"
        },
        "ap-southeast-1": {
          description: "Asia Pacific (Singapore)"
        },
        "ap-southeast-2": {
          description: "Asia Pacific (Sydney)"
        },
        "ap-southeast-3": {
          description: "Asia Pacific (Jakarta)"
        },
        "ap-southeast-4": {
          description: "Asia Pacific (Melbourne)"
        },
        "ap-southeast-5": {
          description: "Asia Pacific (Malaysia)"
        },
        "ap-southeast-7": {
          description: "Asia Pacific (Thailand)"
        },
        "aws-global": {
          description: "AWS Standard global region"
        },
        "ca-central-1": {
          description: "Canada (Central)"
        },
        "ca-west-1": {
          description: "Canada West (Calgary)"
        },
        "eu-central-1": {
          description: "Europe (Frankfurt)"
        },
        "eu-central-2": {
          description: "Europe (Zurich)"
        },
        "eu-north-1": {
          description: "Europe (Stockholm)"
        },
        "eu-south-1": {
          description: "Europe (Milan)"
        },
        "eu-south-2": {
          description: "Europe (Spain)"
        },
        "eu-west-1": {
          description: "Europe (Ireland)"
        },
        "eu-west-2": {
          description: "Europe (London)"
        },
        "eu-west-3": {
          description: "Europe (Paris)"
        },
        "il-central-1": {
          description: "Israel (Tel Aviv)"
        },
        "me-central-1": {
          description: "Middle East (UAE)"
        },
        "me-south-1": {
          description: "Middle East (Bahrain)"
        },
        "mx-central-1": {
          description: "Mexico (Central)"
        },
        "sa-east-1": {
          description: "South America (Sao Paulo)"
        },
        "us-east-1": {
          description: "US East (N. Virginia)"
        },
        "us-east-2": {
          description: "US East (Ohio)"
        },
        "us-west-1": {
          description: "US West (N. California)"
        },
        "us-west-2": {
          description: "US West (Oregon)"
        }
      }
    }, {
      id: "aws-cn",
      outputs: {
        dnsSuffix: "amazonaws.com.cn",
        dualStackDnsSuffix: "api.amazonwebservices.com.cn",
        implicitGlobalRegion: "cn-northwest-1",
        name: "aws-cn",
        supportsDualStack: true,
        supportsFIPS: true
      },
      regionRegex: "^cn\\-\\w+\\-\\d+$",
      regions: {
        "aws-cn-global": {
          description: "AWS China global region"
        },
        "cn-north-1": {
          description: "China (Beijing)"
        },
        "cn-northwest-1": {
          description: "China (Ningxia)"
        }
      }
    }, {
      id: "aws-us-gov",
      outputs: {
        dnsSuffix: "amazonaws.com",
        dualStackDnsSuffix: "api.aws",
        implicitGlobalRegion: "us-gov-west-1",
        name: "aws-us-gov",
        supportsDualStack: true,
        supportsFIPS: true
      },
      regionRegex: "^us\\-gov\\-\\w+\\-\\d+$",
      regions: {
        "aws-us-gov-global": {
          description: "AWS GovCloud (US) global region"
        },
        "us-gov-east-1": {
          description: "AWS GovCloud (US-East)"
        },
        "us-gov-west-1": {
          description: "AWS GovCloud (US-West)"
        }
      }
    }, {
      id: "aws-iso",
      outputs: {
        dnsSuffix: "c2s.ic.gov",
        dualStackDnsSuffix: "c2s.ic.gov",
        implicitGlobalRegion: "us-iso-east-1",
        name: "aws-iso",
        supportsDualStack: false,
        supportsFIPS: true
      },
      regionRegex: "^us\\-iso\\-\\w+\\-\\d+$",
      regions: {
        "aws-iso-global": {
          description: "AWS ISO (US) global region"
        },
        "us-iso-east-1": {
          description: "US ISO East"
        },
        "us-iso-west-1": {
          description: "US ISO WEST"
        }
      }
    }, {
      id: "aws-iso-b",
      outputs: {
        dnsSuffix: "sc2s.sgov.gov",
        dualStackDnsSuffix: "sc2s.sgov.gov",
        implicitGlobalRegion: "us-isob-east-1",
        name: "aws-iso-b",
        supportsDualStack: false,
        supportsFIPS: true
      },
      regionRegex: "^us\\-isob\\-\\w+\\-\\d+$",
      regions: {
        "aws-iso-b-global": {
          description: "AWS ISOB (US) global region"
        },
        "us-isob-east-1": {
          description: "US ISOB East (Ohio)"
        }
      }
    }, {
      id: "aws-iso-e",
      outputs: {
        dnsSuffix: "cloud.adc-e.uk",
        dualStackDnsSuffix: "cloud.adc-e.uk",
        implicitGlobalRegion: "eu-isoe-west-1",
        name: "aws-iso-e",
        supportsDualStack: false,
        supportsFIPS: true
      },
      regionRegex: "^eu\\-isoe\\-\\w+\\-\\d+$",
      regions: {
        "aws-iso-e-global": {
          description: "AWS ISOE (Europe) global region"
        },
        "eu-isoe-west-1": {
          description: "EU ISOE West"
        }
      }
    }, {
      id: "aws-iso-f",
      outputs: {
        dnsSuffix: "csp.hci.ic.gov",
        dualStackDnsSuffix: "csp.hci.ic.gov",
        implicitGlobalRegion: "us-isof-south-1",
        name: "aws-iso-f",
        supportsDualStack: false,
        supportsFIPS: true
      },
      regionRegex: "^us\\-isof\\-\\w+\\-\\d+$",
      regions: {
        "aws-iso-f-global": {
          description: "AWS ISOF global region"
        },
        "us-isof-east-1": {
          description: "US ISOF EAST"
        },
        "us-isof-south-1": {
          description: "US ISOF SOUTH"
        }
      }
    }, {
      id: "aws-eusc",
      outputs: {
        dnsSuffix: "amazonaws.eu",
        dualStackDnsSuffix: "amazonaws.eu",
        implicitGlobalRegion: "eusc-de-east-1",
        name: "aws-eusc",
        supportsDualStack: false,
        supportsFIPS: true
      },
      regionRegex: "^eusc\\-(de)\\-\\w+\\-\\d+$",
      regions: {
        "eusc-de-east-1": {
          description: "EU (Germany)"
        }
      }
    }],
    version: "1.1"
  };
  var K22 = V22;
  var H22 = "";
  var z22 = Ps(A => {
    let {
      partitions: B
    } = K22;
    for (let Z of B) {
      let {
        regions: G,
        outputs: Y
      } = Z;
      for (let [I, W] of Object.entries(G)) {
        if (I === A) {
          return {
            ...Y,
            ...W
          };
        }
      }
    }
    for (let Z of B) {
      let {
        regionRegex: G,
        outputs: Y
      } = Z;
      if (new RegExp(G).test(A)) {
        return {
          ...Y
        };
      }
    }
    let Q = B.find(Z => Z.id === "aws");
    if (!Q) {
      throw new Error("Provided region was not found in the partition array or regex, and default partition with id 'aws' doesn't exist.");
    }
    return {
      ...Q.outputs
    };
  }, "partition");
  var D22 = Ps((A, B = "") => {
    K22 = A;
    H22 = B;
  }, "setPartitionInfo");
  var EF4 = Ps(() => {
    D22(V22, "");
  }, "useDefaultPartitionInfo");
  var $F4 = Ps(() => H22, "getUserAgentPrefix");
  var C22 = {
    isVirtualHostableS3Bucket: F22,
    parseArn: UF4,
    partition: z22
  };
  t7.customEndpointFunctions.aws = C22;
}