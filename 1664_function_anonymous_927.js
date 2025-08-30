qPA => {
  Object.defineProperty(qPA, "__esModule", {
    value: true
  });
  qPA.ruleSet = undefined;
  var VPA = "required";
  var w4 = "type";
  var a5 = "fn";
  var s5 = "argv";
  var Zk = "ref";
  var APA = false;
  var u10 = true;
  var Qk = "booleanEquals";
  var _J = "stringEquals";
  var KPA = "sigv4";
  var HPA = "sts";
  var zPA = "us-east-1";
  var WZ = "endpoint";
  var BPA = "https://sts.{Region}.{PartitionResult#dnsSuffix}";
  var vN = "tree";
  var Pn = "error";
  var d10 = "getAttr";
  var QPA = {
    [VPA]: false,
    [w4]: "String"
  };
  var m10 = {
    [VPA]: true,
    default: false,
    [w4]: "Boolean"
  };
  var DPA = {
    [Zk]: "Endpoint"
  };
  var ZPA = {
    [a5]: "isSet",
    [s5]: [{
      [Zk]: "Region"
    }]
  };
  var xJ = {
    [Zk]: "Region"
  };
  var GPA = {
    [a5]: "aws.partition",
    [s5]: [xJ],
    assign: "PartitionResult"
  };
  var CPA = {
    [Zk]: "UseFIPS"
  };
  var UPA = {
    [Zk]: "UseDualStack"
  };
  var cX = {
    url: "https://sts.amazonaws.com",
    properties: {
      authSchemes: [{
        name: KPA,
        signingName: HPA,
        signingRegion: zPA
      }]
    },
    headers: {}
  };
  var Dz = {};
  var YPA = {
    conditions: [{
      [a5]: _J,
      [s5]: [xJ, "aws-global"]
    }],
    [WZ]: cX,
    [w4]: WZ
  };
  var EPA = {
    [a5]: Qk,
    [s5]: [CPA, true]
  };
  var $PA = {
    [a5]: Qk,
    [s5]: [UPA, true]
  };
  var IPA = {
    [a5]: d10,
    [s5]: [{
      [Zk]: "PartitionResult"
    }, "supportsFIPS"]
  };
  var wPA = {
    [Zk]: "PartitionResult"
  };
  var WPA = {
    [a5]: Qk,
    [s5]: [true, {
      [a5]: d10,
      [s5]: [wPA, "supportsDualStack"]
    }]
  };
  var JPA = [{
    [a5]: "isSet",
    [s5]: [DPA]
  }];
  var XPA = [EPA];
  var FPA = [$PA];
  var Tk9 = {
    version: "1.0",
    parameters: {
      Region: QPA,
      UseDualStack: m10,
      UseFIPS: m10,
      Endpoint: QPA,
      UseGlobalEndpoint: m10
    },
    rules: [{
      conditions: [{
        [a5]: Qk,
        [s5]: [{
          [Zk]: "UseGlobalEndpoint"
        }, u10]
      }, {
        [a5]: "not",
        [s5]: JPA
      }, ZPA, GPA, {
        [a5]: Qk,
        [s5]: [CPA, APA]
      }, {
        [a5]: Qk,
        [s5]: [UPA, APA]
      }],
      rules: [{
        conditions: [{
          [a5]: _J,
          [s5]: [xJ, "ap-northeast-1"]
        }],
        endpoint: cX,
        [w4]: WZ
      }, {
        conditions: [{
          [a5]: _J,
          [s5]: [xJ, "ap-south-1"]
        }],
        endpoint: cX,
        [w4]: WZ
      }, {
        conditions: [{
          [a5]: _J,
          [s5]: [xJ, "ap-southeast-1"]
        }],
        endpoint: cX,
        [w4]: WZ
      }, {
        conditions: [{
          [a5]: _J,
          [s5]: [xJ, "ap-southeast-2"]
        }],
        endpoint: cX,
        [w4]: WZ
      }, YPA, {
        conditions: [{
          [a5]: _J,
          [s5]: [xJ, "ca-central-1"]
        }],
        endpoint: cX,
        [w4]: WZ
      }, {
        conditions: [{
          [a5]: _J,
          [s5]: [xJ, "eu-central-1"]
        }],
        endpoint: cX,
        [w4]: WZ
      }, {
        conditions: [{
          [a5]: _J,
          [s5]: [xJ, "eu-north-1"]
        }],
        endpoint: cX,
        [w4]: WZ
      }, {
        conditions: [{
          [a5]: _J,
          [s5]: [xJ, "eu-west-1"]
        }],
        endpoint: cX,
        [w4]: WZ
      }, {
        conditions: [{
          [a5]: _J,
          [s5]: [xJ, "eu-west-2"]
        }],
        endpoint: cX,
        [w4]: WZ
      }, {
        conditions: [{
          [a5]: _J,
          [s5]: [xJ, "eu-west-3"]
        }],
        endpoint: cX,
        [w4]: WZ
      }, {
        conditions: [{
          [a5]: _J,
          [s5]: [xJ, "sa-east-1"]
        }],
        endpoint: cX,
        [w4]: WZ
      }, {
        conditions: [{
          [a5]: _J,
          [s5]: [xJ, zPA]
        }],
        endpoint: cX,
        [w4]: WZ
      }, {
        conditions: [{
          [a5]: _J,
          [s5]: [xJ, "us-east-2"]
        }],
        endpoint: cX,
        [w4]: WZ
      }, {
        conditions: [{
          [a5]: _J,
          [s5]: [xJ, "us-west-1"]
        }],
        endpoint: cX,
        [w4]: WZ
      }, {
        conditions: [{
          [a5]: _J,
          [s5]: [xJ, "us-west-2"]
        }],
        endpoint: cX,
        [w4]: WZ
      }, {
        endpoint: {
          url: BPA,
          properties: {
            authSchemes: [{
              name: KPA,
              signingName: HPA,
              signingRegion: "{Region}"
            }]
          },
          headers: Dz
        },
        [w4]: WZ
      }],
      [w4]: vN
    }, {
      conditions: JPA,
      rules: [{
        conditions: XPA,
        error: "Invalid Configuration: FIPS and custom endpoint are not supported",
        [w4]: Pn
      }, {
        conditions: FPA,
        error: "Invalid Configuration: Dualstack and custom endpoint are not supported",
        [w4]: Pn
      }, {
        endpoint: {
          url: DPA,
          properties: Dz,
          headers: Dz
        },
        [w4]: WZ
      }],
      [w4]: vN
    }, {
      conditions: [ZPA],
      rules: [{
        conditions: [GPA],
        rules: [{
          conditions: [EPA, $PA],
          rules: [{
            conditions: [{
              [a5]: Qk,
              [s5]: [u10, IPA]
            }, WPA],
            rules: [{
              endpoint: {
                url: "https://sts-fips.{Region}.{PartitionResult#dualStackDnsSuffix}",
                properties: Dz,
                headers: Dz
              },
              [w4]: WZ
            }],
            [w4]: vN
          }, {
            error: "FIPS and DualStack are enabled, but this partition does not support one or both",
            [w4]: Pn
          }],
          [w4]: vN
        }, {
          conditions: XPA,
          rules: [{
            conditions: [{
              [a5]: Qk,
              [s5]: [IPA, u10]
            }],
            rules: [{
              conditions: [{
                [a5]: _J,
                [s5]: [{
                  [a5]: d10,
                  [s5]: [wPA, "name"]
                }, "aws-us-gov"]
              }],
              endpoint: {
                url: "https://sts.{Region}.amazonaws.com",
                properties: Dz,
                headers: Dz
              },
              [w4]: WZ
            }, {
              endpoint: {
                url: "https://sts-fips.{Region}.{PartitionResult#dnsSuffix}",
                properties: Dz,
                headers: Dz
              },
              [w4]: WZ
            }],
            [w4]: vN
          }, {
            error: "FIPS is enabled but this partition does not support FIPS",
            [w4]: Pn
          }],
          [w4]: vN
        }, {
          conditions: FPA,
          rules: [{
            conditions: [WPA],
            rules: [{
              endpoint: {
                url: "https://sts.{Region}.{PartitionResult#dualStackDnsSuffix}",
                properties: Dz,
                headers: Dz
              },
              [w4]: WZ
            }],
            [w4]: vN
          }, {
            error: "DualStack is enabled but this partition does not support DualStack",
            [w4]: Pn
          }],
          [w4]: vN
        }, YPA, {
          endpoint: {
            url: BPA,
            properties: Dz,
            headers: Dz
          },
          [w4]: WZ
        }],
        [w4]: vN
      }],
      [w4]: vN
    }, {
      error: "Invalid Configuration: Missing Region",
      [w4]: Pn
    }]
  };
  qPA.ruleSet = Tk9;
}