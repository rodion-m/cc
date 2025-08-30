FF2 => {
  Object.defineProperty(FF2, "__esModule", {
    value: true
  });
  FF2.ruleSet = undefined;
  var AF2 = "required";
  var O4 = "type";
  var Q8 = "fn";
  var Z8 = "argv";
  var G_ = "ref";
  var cX2 = false;
  var F30 = true;
  var Z_ = "booleanEquals";
  var nJ = "stringEquals";
  var BF2 = "sigv4";
  var QF2 = "sts";
  var ZF2 = "us-east-1";
  var DZ = "endpoint";
  var lX2 = "https://sts.{Region}.{PartitionResult#dnsSuffix}";
  var LL = "tree";
  var Tr = "error";
  var K30 = "getAttr";
  var pX2 = {
    [AF2]: false,
    [O4]: "String"
  };
  var V30 = {
    [AF2]: true,
    default: false,
    [O4]: "Boolean"
  };
  var GF2 = {
    [G_]: "Endpoint"
  };
  var iX2 = {
    [Q8]: "isSet",
    [Z8]: [{
      [G_]: "Region"
    }]
  };
  var aJ = {
    [G_]: "Region"
  };
  var nX2 = {
    [Q8]: "aws.partition",
    [Z8]: [aJ],
    assign: "PartitionResult"
  };
  var YF2 = {
    [G_]: "UseFIPS"
  };
  var IF2 = {
    [G_]: "UseDualStack"
  };
  var BF = {
    url: "https://sts.amazonaws.com",
    properties: {
      authSchemes: [{
        name: BF2,
        signingName: QF2,
        signingRegion: ZF2
      }]
    },
    headers: {}
  };
  var _z = {};
  var aX2 = {
    conditions: [{
      [Q8]: nJ,
      [Z8]: [aJ, "aws-global"]
    }],
    [DZ]: BF,
    [O4]: DZ
  };
  var WF2 = {
    [Q8]: Z_,
    [Z8]: [YF2, true]
  };
  var JF2 = {
    [Q8]: Z_,
    [Z8]: [IF2, true]
  };
  var sX2 = {
    [Q8]: K30,
    [Z8]: [{
      [G_]: "PartitionResult"
    }, "supportsFIPS"]
  };
  var XF2 = {
    [G_]: "PartitionResult"
  };
  var rX2 = {
    [Q8]: Z_,
    [Z8]: [true, {
      [Q8]: K30,
      [Z8]: [XF2, "supportsDualStack"]
    }]
  };
  var oX2 = [{
    [Q8]: "isSet",
    [Z8]: [GF2]
  }];
  var tX2 = [WF2];
  var eX2 = [JF2];
  var Dy4 = {
    version: "1.0",
    parameters: {
      Region: pX2,
      UseDualStack: V30,
      UseFIPS: V30,
      Endpoint: pX2,
      UseGlobalEndpoint: V30
    },
    rules: [{
      conditions: [{
        [Q8]: Z_,
        [Z8]: [{
          [G_]: "UseGlobalEndpoint"
        }, F30]
      }, {
        [Q8]: "not",
        [Z8]: oX2
      }, iX2, nX2, {
        [Q8]: Z_,
        [Z8]: [YF2, cX2]
      }, {
        [Q8]: Z_,
        [Z8]: [IF2, cX2]
      }],
      rules: [{
        conditions: [{
          [Q8]: nJ,
          [Z8]: [aJ, "ap-northeast-1"]
        }],
        endpoint: BF,
        [O4]: DZ
      }, {
        conditions: [{
          [Q8]: nJ,
          [Z8]: [aJ, "ap-south-1"]
        }],
        endpoint: BF,
        [O4]: DZ
      }, {
        conditions: [{
          [Q8]: nJ,
          [Z8]: [aJ, "ap-southeast-1"]
        }],
        endpoint: BF,
        [O4]: DZ
      }, {
        conditions: [{
          [Q8]: nJ,
          [Z8]: [aJ, "ap-southeast-2"]
        }],
        endpoint: BF,
        [O4]: DZ
      }, aX2, {
        conditions: [{
          [Q8]: nJ,
          [Z8]: [aJ, "ca-central-1"]
        }],
        endpoint: BF,
        [O4]: DZ
      }, {
        conditions: [{
          [Q8]: nJ,
          [Z8]: [aJ, "eu-central-1"]
        }],
        endpoint: BF,
        [O4]: DZ
      }, {
        conditions: [{
          [Q8]: nJ,
          [Z8]: [aJ, "eu-north-1"]
        }],
        endpoint: BF,
        [O4]: DZ
      }, {
        conditions: [{
          [Q8]: nJ,
          [Z8]: [aJ, "eu-west-1"]
        }],
        endpoint: BF,
        [O4]: DZ
      }, {
        conditions: [{
          [Q8]: nJ,
          [Z8]: [aJ, "eu-west-2"]
        }],
        endpoint: BF,
        [O4]: DZ
      }, {
        conditions: [{
          [Q8]: nJ,
          [Z8]: [aJ, "eu-west-3"]
        }],
        endpoint: BF,
        [O4]: DZ
      }, {
        conditions: [{
          [Q8]: nJ,
          [Z8]: [aJ, "sa-east-1"]
        }],
        endpoint: BF,
        [O4]: DZ
      }, {
        conditions: [{
          [Q8]: nJ,
          [Z8]: [aJ, ZF2]
        }],
        endpoint: BF,
        [O4]: DZ
      }, {
        conditions: [{
          [Q8]: nJ,
          [Z8]: [aJ, "us-east-2"]
        }],
        endpoint: BF,
        [O4]: DZ
      }, {
        conditions: [{
          [Q8]: nJ,
          [Z8]: [aJ, "us-west-1"]
        }],
        endpoint: BF,
        [O4]: DZ
      }, {
        conditions: [{
          [Q8]: nJ,
          [Z8]: [aJ, "us-west-2"]
        }],
        endpoint: BF,
        [O4]: DZ
      }, {
        endpoint: {
          url: lX2,
          properties: {
            authSchemes: [{
              name: BF2,
              signingName: QF2,
              signingRegion: "{Region}"
            }]
          },
          headers: _z
        },
        [O4]: DZ
      }],
      [O4]: LL
    }, {
      conditions: oX2,
      rules: [{
        conditions: tX2,
        error: "Invalid Configuration: FIPS and custom endpoint are not supported",
        [O4]: Tr
      }, {
        conditions: eX2,
        error: "Invalid Configuration: Dualstack and custom endpoint are not supported",
        [O4]: Tr
      }, {
        endpoint: {
          url: GF2,
          properties: _z,
          headers: _z
        },
        [O4]: DZ
      }],
      [O4]: LL
    }, {
      conditions: [iX2],
      rules: [{
        conditions: [nX2],
        rules: [{
          conditions: [WF2, JF2],
          rules: [{
            conditions: [{
              [Q8]: Z_,
              [Z8]: [F30, sX2]
            }, rX2],
            rules: [{
              endpoint: {
                url: "https://sts-fips.{Region}.{PartitionResult#dualStackDnsSuffix}",
                properties: _z,
                headers: _z
              },
              [O4]: DZ
            }],
            [O4]: LL
          }, {
            error: "FIPS and DualStack are enabled, but this partition does not support one or both",
            [O4]: Tr
          }],
          [O4]: LL
        }, {
          conditions: tX2,
          rules: [{
            conditions: [{
              [Q8]: Z_,
              [Z8]: [sX2, F30]
            }],
            rules: [{
              conditions: [{
                [Q8]: nJ,
                [Z8]: [{
                  [Q8]: K30,
                  [Z8]: [XF2, "name"]
                }, "aws-us-gov"]
              }],
              endpoint: {
                url: "https://sts.{Region}.amazonaws.com",
                properties: _z,
                headers: _z
              },
              [O4]: DZ
            }, {
              endpoint: {
                url: "https://sts-fips.{Region}.{PartitionResult#dnsSuffix}",
                properties: _z,
                headers: _z
              },
              [O4]: DZ
            }],
            [O4]: LL
          }, {
            error: "FIPS is enabled but this partition does not support FIPS",
            [O4]: Tr
          }],
          [O4]: LL
        }, {
          conditions: eX2,
          rules: [{
            conditions: [rX2],
            rules: [{
              endpoint: {
                url: "https://sts.{Region}.{PartitionResult#dualStackDnsSuffix}",
                properties: _z,
                headers: _z
              },
              [O4]: DZ
            }],
            [O4]: LL
          }, {
            error: "DualStack is enabled but this partition does not support DualStack",
            [O4]: Tr
          }],
          [O4]: LL
        }, aX2, {
          endpoint: {
            url: lX2,
            properties: _z,
            headers: _z
          },
          [O4]: DZ
        }],
        [O4]: LL
      }],
      [O4]: LL
    }, {
      error: "Invalid Configuration: Missing Region",
      [O4]: Tr
    }]
  };
  FF2.ruleSet = Dy4;
}