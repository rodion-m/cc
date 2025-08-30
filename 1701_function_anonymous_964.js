(xC8, TbA) => {
  var {
    defineProperty: zE1,
    getOwnPropertyDescriptor: Lp9,
    getOwnPropertyNames: Mp9
  } = Object;
  var Op9 = Object.prototype.hasOwnProperty;
  var ln = (A, B) => zE1(A, "name", {
    value: B,
    configurable: true
  });
  var Rp9 = (A, B) => {
    for (var Q in B) {
      zE1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var Tp9 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of Mp9(B)) {
        if (!Op9.call(A, G) && G !== Q) {
          zE1(A, G, {
            get: () => B[G],
            enumerable: !(Z = Lp9(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var Pp9 = A => Tp9(zE1({}, "__esModule", {
    value: true
  }), A);
  var $bA = {};
  Rp9($bA, {
    ConditionObject: () => r7.ConditionObject,
    DeprecatedObject: () => r7.DeprecatedObject,
    EndpointError: () => r7.EndpointError,
    EndpointObject: () => r7.EndpointObject,
    EndpointObjectHeaders: () => r7.EndpointObjectHeaders,
    EndpointObjectProperties: () => r7.EndpointObjectProperties,
    EndpointParams: () => r7.EndpointParams,
    EndpointResolverOptions: () => r7.EndpointResolverOptions,
    EndpointRuleObject: () => r7.EndpointRuleObject,
    ErrorRuleObject: () => r7.ErrorRuleObject,
    EvaluateOptions: () => r7.EvaluateOptions,
    Expression: () => r7.Expression,
    FunctionArgv: () => r7.FunctionArgv,
    FunctionObject: () => r7.FunctionObject,
    FunctionReturn: () => r7.FunctionReturn,
    ParameterObject: () => r7.ParameterObject,
    ReferenceObject: () => r7.ReferenceObject,
    ReferenceRecord: () => r7.ReferenceRecord,
    RuleSetObject: () => r7.RuleSetObject,
    RuleSetRules: () => r7.RuleSetRules,
    TreeRuleObject: () => r7.TreeRuleObject,
    awsEndpointFunctions: () => RbA,
    getUserAgentPrefix: () => kp9,
    isIpAddress: () => r7.isIpAddress,
    partition: () => MbA,
    resolveEndpoint: () => r7.resolveEndpoint,
    setPartitionInfo: () => ObA,
    useDefaultPartitionInfo: () => yp9
  });
  TbA.exports = Pp9($bA);
  var r7 = y3();
  var wbA = ln((A, B = false) => {
    if (B) {
      for (let Q of A.split(".")) {
        if (!wbA(Q)) {
          return false;
        }
      }
      return true;
    }
    if (!r7.isValidHostLabel(A)) {
      return false;
    }
    if (A.length < 3 || A.length > 63) {
      return false;
    }
    if (A !== A.toLowerCase()) {
      return false;
    }
    if (r7.isIpAddress(A)) {
      return false;
    }
    return true;
  }, "isVirtualHostableS3Bucket");
  var EbA = ":";
  var Sp9 = "/";
  var jp9 = ln(A => {
    let B = A.split(EbA);
    if (B.length < 6) {
      return null;
    }
    let [Q, Z, G, Y, I, ...W] = B;
    if (Q !== "arn" || Z === "" || G === "" || W.join(EbA) === "") {
      return null;
    }
    let J = W.map(X => X.split(Sp9)).flat();
    return {
      partition: Z,
      service: G,
      region: Y,
      accountId: I,
      resourceId: J
    };
  }, "parseArn");
  var qbA = {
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
  var NbA = qbA;
  var LbA = "";
  var MbA = ln(A => {
    let {
      partitions: B
    } = NbA;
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
  var ObA = ln((A, B = "") => {
    NbA = A;
    LbA = B;
  }, "setPartitionInfo");
  var yp9 = ln(() => {
    ObA(qbA, "");
  }, "useDefaultPartitionInfo");
  var kp9 = ln(() => LbA, "getUserAgentPrefix");
  var RbA = {
    isVirtualHostableS3Bucket: wbA,
    parseArn: jp9,
    partition: MbA
  };
  r7.customEndpointFunctions.aws = RbA;
}