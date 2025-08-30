elA => {
  Object.defineProperty(elA, "__esModule", {
    value: true
  });
  elA.ruleSet = undefined;
  var clA = "required";
  var q4 = "type";
  var r5 = "fn";
  var o5 = "argv";
  var Uk = "ref";
  var klA = false;
  var qB0 = true;
  var Ck = "booleanEquals";
  var fJ = "stringEquals";
  var llA = "sigv4";
  var plA = "sts";
  var ilA = "us-east-1";
  var FZ = "endpoint";
  var _lA = "https://sts.{Region}.{PartitionResult#dnsSuffix}";
  var nN = "tree";
  var Ua = "error";
  var LB0 = "getAttr";
  var xlA = {
    [clA]: false,
    [q4]: "String"
  };
  var NB0 = {
    [clA]: true,
    default: false,
    [q4]: "Boolean"
  };
  var nlA = {
    [Uk]: "Endpoint"
  };
  var vlA = {
    [r5]: "isSet",
    [o5]: [{
      [Uk]: "Region"
    }]
  };
  var hJ = {
    [Uk]: "Region"
  };
  var blA = {
    [r5]: "aws.partition",
    [o5]: [hJ],
    assign: "PartitionResult"
  };
  var alA = {
    [Uk]: "UseFIPS"
  };
  var slA = {
    [Uk]: "UseDualStack"
  };
  var iX = {
    url: "https://sts.amazonaws.com",
    properties: {
      authSchemes: [{
        name: llA,
        signingName: plA,
        signingRegion: ilA
      }]
    },
    headers: {}
  };
  var Uz = {};
  var flA = {
    conditions: [{
      [r5]: fJ,
      [o5]: [hJ, "aws-global"]
    }],
    [FZ]: iX,
    [q4]: FZ
  };
  var rlA = {
    [r5]: Ck,
    [o5]: [alA, true]
  };
  var olA = {
    [r5]: Ck,
    [o5]: [slA, true]
  };
  var hlA = {
    [r5]: LB0,
    [o5]: [{
      [Uk]: "PartitionResult"
    }, "supportsFIPS"]
  };
  var tlA = {
    [Uk]: "PartitionResult"
  };
  var glA = {
    [r5]: Ck,
    [o5]: [true, {
      [r5]: LB0,
      [o5]: [tlA, "supportsDualStack"]
    }]
  };
  var ulA = [{
    [r5]: "isSet",
    [o5]: [nlA]
  }];
  var mlA = [rlA];
  var dlA = [olA];
  var MA4 = {
    version: "1.0",
    parameters: {
      Region: xlA,
      UseDualStack: NB0,
      UseFIPS: NB0,
      Endpoint: xlA,
      UseGlobalEndpoint: NB0
    },
    rules: [{
      conditions: [{
        [r5]: Ck,
        [o5]: [{
          [Uk]: "UseGlobalEndpoint"
        }, qB0]
      }, {
        [r5]: "not",
        [o5]: ulA
      }, vlA, blA, {
        [r5]: Ck,
        [o5]: [alA, klA]
      }, {
        [r5]: Ck,
        [o5]: [slA, klA]
      }],
      rules: [{
        conditions: [{
          [r5]: fJ,
          [o5]: [hJ, "ap-northeast-1"]
        }],
        endpoint: iX,
        [q4]: FZ
      }, {
        conditions: [{
          [r5]: fJ,
          [o5]: [hJ, "ap-south-1"]
        }],
        endpoint: iX,
        [q4]: FZ
      }, {
        conditions: [{
          [r5]: fJ,
          [o5]: [hJ, "ap-southeast-1"]
        }],
        endpoint: iX,
        [q4]: FZ
      }, {
        conditions: [{
          [r5]: fJ,
          [o5]: [hJ, "ap-southeast-2"]
        }],
        endpoint: iX,
        [q4]: FZ
      }, flA, {
        conditions: [{
          [r5]: fJ,
          [o5]: [hJ, "ca-central-1"]
        }],
        endpoint: iX,
        [q4]: FZ
      }, {
        conditions: [{
          [r5]: fJ,
          [o5]: [hJ, "eu-central-1"]
        }],
        endpoint: iX,
        [q4]: FZ
      }, {
        conditions: [{
          [r5]: fJ,
          [o5]: [hJ, "eu-north-1"]
        }],
        endpoint: iX,
        [q4]: FZ
      }, {
        conditions: [{
          [r5]: fJ,
          [o5]: [hJ, "eu-west-1"]
        }],
        endpoint: iX,
        [q4]: FZ
      }, {
        conditions: [{
          [r5]: fJ,
          [o5]: [hJ, "eu-west-2"]
        }],
        endpoint: iX,
        [q4]: FZ
      }, {
        conditions: [{
          [r5]: fJ,
          [o5]: [hJ, "eu-west-3"]
        }],
        endpoint: iX,
        [q4]: FZ
      }, {
        conditions: [{
          [r5]: fJ,
          [o5]: [hJ, "sa-east-1"]
        }],
        endpoint: iX,
        [q4]: FZ
      }, {
        conditions: [{
          [r5]: fJ,
          [o5]: [hJ, ilA]
        }],
        endpoint: iX,
        [q4]: FZ
      }, {
        conditions: [{
          [r5]: fJ,
          [o5]: [hJ, "us-east-2"]
        }],
        endpoint: iX,
        [q4]: FZ
      }, {
        conditions: [{
          [r5]: fJ,
          [o5]: [hJ, "us-west-1"]
        }],
        endpoint: iX,
        [q4]: FZ
      }, {
        conditions: [{
          [r5]: fJ,
          [o5]: [hJ, "us-west-2"]
        }],
        endpoint: iX,
        [q4]: FZ
      }, {
        endpoint: {
          url: _lA,
          properties: {
            authSchemes: [{
              name: llA,
              signingName: plA,
              signingRegion: "{Region}"
            }]
          },
          headers: Uz
        },
        [q4]: FZ
      }],
      [q4]: nN
    }, {
      conditions: ulA,
      rules: [{
        conditions: mlA,
        error: "Invalid Configuration: FIPS and custom endpoint are not supported",
        [q4]: Ua
      }, {
        conditions: dlA,
        error: "Invalid Configuration: Dualstack and custom endpoint are not supported",
        [q4]: Ua
      }, {
        endpoint: {
          url: nlA,
          properties: Uz,
          headers: Uz
        },
        [q4]: FZ
      }],
      [q4]: nN
    }, {
      conditions: [vlA],
      rules: [{
        conditions: [blA],
        rules: [{
          conditions: [rlA, olA],
          rules: [{
            conditions: [{
              [r5]: Ck,
              [o5]: [qB0, hlA]
            }, glA],
            rules: [{
              endpoint: {
                url: "https://sts-fips.{Region}.{PartitionResult#dualStackDnsSuffix}",
                properties: Uz,
                headers: Uz
              },
              [q4]: FZ
            }],
            [q4]: nN
          }, {
            error: "FIPS and DualStack are enabled, but this partition does not support one or both",
            [q4]: Ua
          }],
          [q4]: nN
        }, {
          conditions: mlA,
          rules: [{
            conditions: [{
              [r5]: Ck,
              [o5]: [hlA, qB0]
            }],
            rules: [{
              conditions: [{
                [r5]: fJ,
                [o5]: [{
                  [r5]: LB0,
                  [o5]: [tlA, "name"]
                }, "aws-us-gov"]
              }],
              endpoint: {
                url: "https://sts.{Region}.amazonaws.com",
                properties: Uz,
                headers: Uz
              },
              [q4]: FZ
            }, {
              endpoint: {
                url: "https://sts-fips.{Region}.{PartitionResult#dnsSuffix}",
                properties: Uz,
                headers: Uz
              },
              [q4]: FZ
            }],
            [q4]: nN
          }, {
            error: "FIPS is enabled but this partition does not support FIPS",
            [q4]: Ua
          }],
          [q4]: nN
        }, {
          conditions: dlA,
          rules: [{
            conditions: [glA],
            rules: [{
              endpoint: {
                url: "https://sts.{Region}.{PartitionResult#dualStackDnsSuffix}",
                properties: Uz,
                headers: Uz
              },
              [q4]: FZ
            }],
            [q4]: nN
          }, {
            error: "DualStack is enabled but this partition does not support DualStack",
            [q4]: Ua
          }],
          [q4]: nN
        }, flA, {
          endpoint: {
            url: _lA,
            properties: Uz,
            headers: Uz
          },
          [q4]: FZ
        }],
        [q4]: nN
      }],
      [q4]: nN
    }, {
      error: "Invalid Configuration: Missing Region",
      [q4]: Ua
    }]
  };
  elA.ruleSet = MA4;
}