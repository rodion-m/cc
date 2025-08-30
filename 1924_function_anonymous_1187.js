S72 => {
  Object.defineProperty(S72, "__esModule", {
    value: true
  });
  S72.ruleSet = undefined;
  var $72 = "required";
  var M4 = "type";
  var A8 = "fn";
  var B8 = "argv";
  var ok = "ref";
  var J72 = false;
  var Y80 = true;
  var rk = "booleanEquals";
  var cJ = "stringEquals";
  var w72 = "sigv4";
  var q72 = "sts";
  var N72 = "us-east-1";
  var HZ = "endpoint";
  var X72 = "https://sts.{Region}.{PartitionResult#dnsSuffix}";
  var UL = "tree";
  var Br = "error";
  var W80 = "getAttr";
  var F72 = {
    [$72]: false,
    [M4]: "String"
  };
  var I80 = {
    [$72]: true,
    default: false,
    [M4]: "Boolean"
  };
  var L72 = {
    [ok]: "Endpoint"
  };
  var V72 = {
    [A8]: "isSet",
    [B8]: [{
      [ok]: "Region"
    }]
  };
  var lJ = {
    [ok]: "Region"
  };
  var K72 = {
    [A8]: "aws.partition",
    [B8]: [lJ],
    assign: "PartitionResult"
  };
  var M72 = {
    [ok]: "UseFIPS"
  };
  var O72 = {
    [ok]: "UseDualStack"
  };
  var AF = {
    url: "https://sts.amazonaws.com",
    properties: {
      authSchemes: [{
        name: w72,
        signingName: q72,
        signingRegion: N72
      }]
    },
    headers: {}
  };
  var jz = {};
  var H72 = {
    conditions: [{
      [A8]: cJ,
      [B8]: [lJ, "aws-global"]
    }],
    [HZ]: AF,
    [M4]: HZ
  };
  var R72 = {
    [A8]: rk,
    [B8]: [M72, true]
  };
  var T72 = {
    [A8]: rk,
    [B8]: [O72, true]
  };
  var z72 = {
    [A8]: W80,
    [B8]: [{
      [ok]: "PartitionResult"
    }, "supportsFIPS"]
  };
  var P72 = {
    [ok]: "PartitionResult"
  };
  var D72 = {
    [A8]: rk,
    [B8]: [true, {
      [A8]: W80,
      [B8]: [P72, "supportsDualStack"]
    }]
  };
  var C72 = [{
    [A8]: "isSet",
    [B8]: [L72]
  }];
  var U72 = [R72];
  var E72 = [T72];
  var Rw4 = {
    version: "1.0",
    parameters: {
      Region: F72,
      UseDualStack: I80,
      UseFIPS: I80,
      Endpoint: F72,
      UseGlobalEndpoint: I80
    },
    rules: [{
      conditions: [{
        [A8]: rk,
        [B8]: [{
          [ok]: "UseGlobalEndpoint"
        }, Y80]
      }, {
        [A8]: "not",
        [B8]: C72
      }, V72, K72, {
        [A8]: rk,
        [B8]: [M72, J72]
      }, {
        [A8]: rk,
        [B8]: [O72, J72]
      }],
      rules: [{
        conditions: [{
          [A8]: cJ,
          [B8]: [lJ, "ap-northeast-1"]
        }],
        endpoint: AF,
        [M4]: HZ
      }, {
        conditions: [{
          [A8]: cJ,
          [B8]: [lJ, "ap-south-1"]
        }],
        endpoint: AF,
        [M4]: HZ
      }, {
        conditions: [{
          [A8]: cJ,
          [B8]: [lJ, "ap-southeast-1"]
        }],
        endpoint: AF,
        [M4]: HZ
      }, {
        conditions: [{
          [A8]: cJ,
          [B8]: [lJ, "ap-southeast-2"]
        }],
        endpoint: AF,
        [M4]: HZ
      }, H72, {
        conditions: [{
          [A8]: cJ,
          [B8]: [lJ, "ca-central-1"]
        }],
        endpoint: AF,
        [M4]: HZ
      }, {
        conditions: [{
          [A8]: cJ,
          [B8]: [lJ, "eu-central-1"]
        }],
        endpoint: AF,
        [M4]: HZ
      }, {
        conditions: [{
          [A8]: cJ,
          [B8]: [lJ, "eu-north-1"]
        }],
        endpoint: AF,
        [M4]: HZ
      }, {
        conditions: [{
          [A8]: cJ,
          [B8]: [lJ, "eu-west-1"]
        }],
        endpoint: AF,
        [M4]: HZ
      }, {
        conditions: [{
          [A8]: cJ,
          [B8]: [lJ, "eu-west-2"]
        }],
        endpoint: AF,
        [M4]: HZ
      }, {
        conditions: [{
          [A8]: cJ,
          [B8]: [lJ, "eu-west-3"]
        }],
        endpoint: AF,
        [M4]: HZ
      }, {
        conditions: [{
          [A8]: cJ,
          [B8]: [lJ, "sa-east-1"]
        }],
        endpoint: AF,
        [M4]: HZ
      }, {
        conditions: [{
          [A8]: cJ,
          [B8]: [lJ, N72]
        }],
        endpoint: AF,
        [M4]: HZ
      }, {
        conditions: [{
          [A8]: cJ,
          [B8]: [lJ, "us-east-2"]
        }],
        endpoint: AF,
        [M4]: HZ
      }, {
        conditions: [{
          [A8]: cJ,
          [B8]: [lJ, "us-west-1"]
        }],
        endpoint: AF,
        [M4]: HZ
      }, {
        conditions: [{
          [A8]: cJ,
          [B8]: [lJ, "us-west-2"]
        }],
        endpoint: AF,
        [M4]: HZ
      }, {
        endpoint: {
          url: X72,
          properties: {
            authSchemes: [{
              name: w72,
              signingName: q72,
              signingRegion: "{Region}"
            }]
          },
          headers: jz
        },
        [M4]: HZ
      }],
      [M4]: UL
    }, {
      conditions: C72,
      rules: [{
        conditions: U72,
        error: "Invalid Configuration: FIPS and custom endpoint are not supported",
        [M4]: Br
      }, {
        conditions: E72,
        error: "Invalid Configuration: Dualstack and custom endpoint are not supported",
        [M4]: Br
      }, {
        endpoint: {
          url: L72,
          properties: jz,
          headers: jz
        },
        [M4]: HZ
      }],
      [M4]: UL
    }, {
      conditions: [V72],
      rules: [{
        conditions: [K72],
        rules: [{
          conditions: [R72, T72],
          rules: [{
            conditions: [{
              [A8]: rk,
              [B8]: [Y80, z72]
            }, D72],
            rules: [{
              endpoint: {
                url: "https://sts-fips.{Region}.{PartitionResult#dualStackDnsSuffix}",
                properties: jz,
                headers: jz
              },
              [M4]: HZ
            }],
            [M4]: UL
          }, {
            error: "FIPS and DualStack are enabled, but this partition does not support one or both",
            [M4]: Br
          }],
          [M4]: UL
        }, {
          conditions: U72,
          rules: [{
            conditions: [{
              [A8]: rk,
              [B8]: [z72, Y80]
            }],
            rules: [{
              conditions: [{
                [A8]: cJ,
                [B8]: [{
                  [A8]: W80,
                  [B8]: [P72, "name"]
                }, "aws-us-gov"]
              }],
              endpoint: {
                url: "https://sts.{Region}.amazonaws.com",
                properties: jz,
                headers: jz
              },
              [M4]: HZ
            }, {
              endpoint: {
                url: "https://sts-fips.{Region}.{PartitionResult#dnsSuffix}",
                properties: jz,
                headers: jz
              },
              [M4]: HZ
            }],
            [M4]: UL
          }, {
            error: "FIPS is enabled but this partition does not support FIPS",
            [M4]: Br
          }],
          [M4]: UL
        }, {
          conditions: E72,
          rules: [{
            conditions: [D72],
            rules: [{
              endpoint: {
                url: "https://sts.{Region}.{PartitionResult#dualStackDnsSuffix}",
                properties: jz,
                headers: jz
              },
              [M4]: HZ
            }],
            [M4]: UL
          }, {
            error: "DualStack is enabled but this partition does not support DualStack",
            [M4]: Br
          }],
          [M4]: UL
        }, H72, {
          endpoint: {
            url: X72,
            properties: jz,
            headers: jz
          },
          [M4]: HZ
        }],
        [M4]: UL
      }],
      [M4]: UL
    }, {
      error: "Invalid Configuration: Missing Region",
      [M4]: Br
    }]
  };
  S72.ruleSet = Rw4;
}