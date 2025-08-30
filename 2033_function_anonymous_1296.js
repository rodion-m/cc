CU2 => {
  Object.defineProperty(CU2, "__esModule", {
    value: true
  });
  CU2.ruleSet = undefined;
  var IU2 = "required";
  var R4 = "type";
  var G8 = "fn";
  var Y8 = "argv";
  var V_ = "ref";
  var sC2 = false;
  var IG0 = true;
  var F_ = "booleanEquals";
  var rJ = "stringEquals";
  var WU2 = "sigv4";
  var JU2 = "sts";
  var XU2 = "us-east-1";
  var EZ = "endpoint";
  var rC2 = "https://sts.{Region}.{PartitionResult#dnsSuffix}";
  var PL = "tree";
  var lr = "error";
  var JG0 = "getAttr";
  var oC2 = {
    [IU2]: false,
    [R4]: "String"
  };
  var WG0 = {
    [IU2]: true,
    default: false,
    [R4]: "Boolean"
  };
  var FU2 = {
    [V_]: "Endpoint"
  };
  var tC2 = {
    [G8]: "isSet",
    [Y8]: [{
      [V_]: "Region"
    }]
  };
  var oJ = {
    [V_]: "Region"
  };
  var eC2 = {
    [G8]: "aws.partition",
    [Y8]: [oJ],
    assign: "PartitionResult"
  };
  var VU2 = {
    [V_]: "UseFIPS"
  };
  var KU2 = {
    [V_]: "UseDualStack"
  };
  var GF = {
    url: "https://sts.amazonaws.com",
    properties: {
      authSchemes: [{
        name: WU2,
        signingName: JU2,
        signingRegion: XU2
      }]
    },
    headers: {}
  };
  var fz = {};
  var AU2 = {
    conditions: [{
      [G8]: rJ,
      [Y8]: [oJ, "aws-global"]
    }],
    [EZ]: GF,
    [R4]: EZ
  };
  var HU2 = {
    [G8]: F_,
    [Y8]: [VU2, true]
  };
  var zU2 = {
    [G8]: F_,
    [Y8]: [KU2, true]
  };
  var BU2 = {
    [G8]: JG0,
    [Y8]: [{
      [V_]: "PartitionResult"
    }, "supportsFIPS"]
  };
  var DU2 = {
    [V_]: "PartitionResult"
  };
  var QU2 = {
    [G8]: F_,
    [Y8]: [true, {
      [G8]: JG0,
      [Y8]: [DU2, "supportsDualStack"]
    }]
  };
  var ZU2 = [{
    [G8]: "isSet",
    [Y8]: [FU2]
  }];
  var GU2 = [HU2];
  var YU2 = [zU2];
  var qm4 = {
    version: "1.0",
    parameters: {
      Region: oC2,
      UseDualStack: WG0,
      UseFIPS: WG0,
      Endpoint: oC2,
      UseGlobalEndpoint: WG0
    },
    rules: [{
      conditions: [{
        [G8]: F_,
        [Y8]: [{
          [V_]: "UseGlobalEndpoint"
        }, IG0]
      }, {
        [G8]: "not",
        [Y8]: ZU2
      }, tC2, eC2, {
        [G8]: F_,
        [Y8]: [VU2, sC2]
      }, {
        [G8]: F_,
        [Y8]: [KU2, sC2]
      }],
      rules: [{
        conditions: [{
          [G8]: rJ,
          [Y8]: [oJ, "ap-northeast-1"]
        }],
        endpoint: GF,
        [R4]: EZ
      }, {
        conditions: [{
          [G8]: rJ,
          [Y8]: [oJ, "ap-south-1"]
        }],
        endpoint: GF,
        [R4]: EZ
      }, {
        conditions: [{
          [G8]: rJ,
          [Y8]: [oJ, "ap-southeast-1"]
        }],
        endpoint: GF,
        [R4]: EZ
      }, {
        conditions: [{
          [G8]: rJ,
          [Y8]: [oJ, "ap-southeast-2"]
        }],
        endpoint: GF,
        [R4]: EZ
      }, AU2, {
        conditions: [{
          [G8]: rJ,
          [Y8]: [oJ, "ca-central-1"]
        }],
        endpoint: GF,
        [R4]: EZ
      }, {
        conditions: [{
          [G8]: rJ,
          [Y8]: [oJ, "eu-central-1"]
        }],
        endpoint: GF,
        [R4]: EZ
      }, {
        conditions: [{
          [G8]: rJ,
          [Y8]: [oJ, "eu-north-1"]
        }],
        endpoint: GF,
        [R4]: EZ
      }, {
        conditions: [{
          [G8]: rJ,
          [Y8]: [oJ, "eu-west-1"]
        }],
        endpoint: GF,
        [R4]: EZ
      }, {
        conditions: [{
          [G8]: rJ,
          [Y8]: [oJ, "eu-west-2"]
        }],
        endpoint: GF,
        [R4]: EZ
      }, {
        conditions: [{
          [G8]: rJ,
          [Y8]: [oJ, "eu-west-3"]
        }],
        endpoint: GF,
        [R4]: EZ
      }, {
        conditions: [{
          [G8]: rJ,
          [Y8]: [oJ, "sa-east-1"]
        }],
        endpoint: GF,
        [R4]: EZ
      }, {
        conditions: [{
          [G8]: rJ,
          [Y8]: [oJ, XU2]
        }],
        endpoint: GF,
        [R4]: EZ
      }, {
        conditions: [{
          [G8]: rJ,
          [Y8]: [oJ, "us-east-2"]
        }],
        endpoint: GF,
        [R4]: EZ
      }, {
        conditions: [{
          [G8]: rJ,
          [Y8]: [oJ, "us-west-1"]
        }],
        endpoint: GF,
        [R4]: EZ
      }, {
        conditions: [{
          [G8]: rJ,
          [Y8]: [oJ, "us-west-2"]
        }],
        endpoint: GF,
        [R4]: EZ
      }, {
        endpoint: {
          url: rC2,
          properties: {
            authSchemes: [{
              name: WU2,
              signingName: JU2,
              signingRegion: "{Region}"
            }]
          },
          headers: fz
        },
        [R4]: EZ
      }],
      [R4]: PL
    }, {
      conditions: ZU2,
      rules: [{
        conditions: GU2,
        error: "Invalid Configuration: FIPS and custom endpoint are not supported",
        [R4]: lr
      }, {
        conditions: YU2,
        error: "Invalid Configuration: Dualstack and custom endpoint are not supported",
        [R4]: lr
      }, {
        endpoint: {
          url: FU2,
          properties: fz,
          headers: fz
        },
        [R4]: EZ
      }],
      [R4]: PL
    }, {
      conditions: [tC2],
      rules: [{
        conditions: [eC2],
        rules: [{
          conditions: [HU2, zU2],
          rules: [{
            conditions: [{
              [G8]: F_,
              [Y8]: [IG0, BU2]
            }, QU2],
            rules: [{
              endpoint: {
                url: "https://sts-fips.{Region}.{PartitionResult#dualStackDnsSuffix}",
                properties: fz,
                headers: fz
              },
              [R4]: EZ
            }],
            [R4]: PL
          }, {
            error: "FIPS and DualStack are enabled, but this partition does not support one or both",
            [R4]: lr
          }],
          [R4]: PL
        }, {
          conditions: GU2,
          rules: [{
            conditions: [{
              [G8]: F_,
              [Y8]: [BU2, IG0]
            }],
            rules: [{
              conditions: [{
                [G8]: rJ,
                [Y8]: [{
                  [G8]: JG0,
                  [Y8]: [DU2, "name"]
                }, "aws-us-gov"]
              }],
              endpoint: {
                url: "https://sts.{Region}.amazonaws.com",
                properties: fz,
                headers: fz
              },
              [R4]: EZ
            }, {
              endpoint: {
                url: "https://sts-fips.{Region}.{PartitionResult#dnsSuffix}",
                properties: fz,
                headers: fz
              },
              [R4]: EZ
            }],
            [R4]: PL
          }, {
            error: "FIPS is enabled but this partition does not support FIPS",
            [R4]: lr
          }],
          [R4]: PL
        }, {
          conditions: YU2,
          rules: [{
            conditions: [QU2],
            rules: [{
              endpoint: {
                url: "https://sts.{Region}.{PartitionResult#dualStackDnsSuffix}",
                properties: fz,
                headers: fz
              },
              [R4]: EZ
            }],
            [R4]: PL
          }, {
            error: "DualStack is enabled but this partition does not support DualStack",
            [R4]: lr
          }],
          [R4]: PL
        }, AU2, {
          endpoint: {
            url: rC2,
            properties: fz,
            headers: fz
          },
          [R4]: EZ
        }],
        [R4]: PL
      }],
      [R4]: PL
    }, {
      error: "Invalid Configuration: Missing Region",
      [R4]: lr
    }]
  };
  CU2.ruleSet = qm4;
}