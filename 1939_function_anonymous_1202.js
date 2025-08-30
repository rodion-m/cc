(fM8, GG2) => {
  var {
    defineProperty: bN1,
    getOwnPropertyDescriptor: mL4,
    getOwnPropertyNames: dL4
  } = Object;
  var cL4 = Object.prototype.hasOwnProperty;
  var Vr = (A, B) => bN1(A, "name", {
    value: B,
    configurable: true
  });
  var lL4 = (A, B) => {
    for (var Q in B) {
      bN1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var pL4 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of dL4(B)) {
        if (!cL4.call(A, G) && G !== Q) {
          bN1(A, G, {
            get: () => B[G],
            enumerable: !(Z = mL4(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var iL4 = A => pL4(bN1({}, "__esModule", {
    value: true
  }), A);
  var rZ2 = {};
  lL4(rZ2, {
    ConditionObject: () => e7.ConditionObject,
    DeprecatedObject: () => e7.DeprecatedObject,
    EndpointError: () => e7.EndpointError,
    EndpointObject: () => e7.EndpointObject,
    EndpointObjectHeaders: () => e7.EndpointObjectHeaders,
    EndpointObjectProperties: () => e7.EndpointObjectProperties,
    EndpointParams: () => e7.EndpointParams,
    EndpointResolverOptions: () => e7.EndpointResolverOptions,
    EndpointRuleObject: () => e7.EndpointRuleObject,
    ErrorRuleObject: () => e7.ErrorRuleObject,
    EvaluateOptions: () => e7.EvaluateOptions,
    Expression: () => e7.Expression,
    FunctionArgv: () => e7.FunctionArgv,
    FunctionObject: () => e7.FunctionObject,
    FunctionReturn: () => e7.FunctionReturn,
    ParameterObject: () => e7.ParameterObject,
    ReferenceObject: () => e7.ReferenceObject,
    ReferenceRecord: () => e7.ReferenceRecord,
    RuleSetObject: () => e7.RuleSetObject,
    RuleSetRules: () => e7.RuleSetRules,
    TreeRuleObject: () => e7.TreeRuleObject,
    awsEndpointFunctions: () => ZG2,
    getUserAgentPrefix: () => rL4,
    isIpAddress: () => e7.isIpAddress,
    partition: () => BG2,
    resolveEndpoint: () => e7.resolveEndpoint,
    setPartitionInfo: () => QG2,
    useDefaultPartitionInfo: () => sL4
  });
  GG2.exports = iL4(rZ2);
  var e7 = y3();
  var oZ2 = Vr((A, B = false) => {
    if (B) {
      for (let Q of A.split(".")) {
        if (!oZ2(Q)) {
          return false;
        }
      }
      return true;
    }
    if (!e7.isValidHostLabel(A)) {
      return false;
    }
    if (A.length < 3 || A.length > 63) {
      return false;
    }
    if (A !== A.toLowerCase()) {
      return false;
    }
    if (e7.isIpAddress(A)) {
      return false;
    }
    return true;
  }, "isVirtualHostableS3Bucket");
  var sZ2 = ":";
  var nL4 = "/";
  var aL4 = Vr(A => {
    let B = A.split(sZ2);
    if (B.length < 6) {
      return null;
    }
    let [Q, Z, G, Y, I, ...W] = B;
    if (Q !== "arn" || Z === "" || G === "" || W.join(sZ2) === "") {
      return null;
    }
    let J = W.map(X => X.split(nL4)).flat();
    return {
      partition: Z,
      service: G,
      region: Y,
      accountId: I,
      resourceId: J
    };
  }, "parseArn");
  var tZ2 = {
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
  var eZ2 = tZ2;
  var AG2 = "";
  var BG2 = Vr(A => {
    let {
      partitions: B
    } = eZ2;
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
  var QG2 = Vr((A, B = "") => {
    eZ2 = A;
    AG2 = B;
  }, "setPartitionInfo");
  var sL4 = Vr(() => {
    QG2(tZ2, "");
  }, "useDefaultPartitionInfo");
  var rL4 = Vr(() => AG2, "getUserAgentPrefix");
  var ZG2 = {
    isVirtualHostableS3Bucket: oZ2,
    parseArn: aL4,
    partition: BG2
  };
  e7.customEndpointFunctions.aws = ZG2;
}