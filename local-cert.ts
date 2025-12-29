import * as pulumi from "@pulumi/pulumi";
import * as tls_self_signed_cert from "@pulumi/tls-self-signed-cert";

export interface certArguments {
  dnsName: string;
}

export class LogMeupCert extends pulumi.ComponentResource {
  public readonly pem: pulumi.Output<string>;
  public readonly key: pulumi.Output<string>;

  constructor(name: string, args: certArguments, opts?: pulumi.ComponentResourceOptions) {
    super("local-certs:index:LogMeupCert", name, {}, opts);

    const cert = new tls_self_signed_cert.SelfSignedCertificate(name, {
      dnsName: args.dnsName,
      validityPeriodHours: 807660,
      localValidityPeriodHours: 127520,
      subject: {
        commonName: "logmeup-" + name,
        organization: "logmeup"
      },
    }, { parent: this });

    this.pem = cert.pem;
    this.key = cert.privateKey;

    this.registerOutputs({
      pem: this.pem,
      key: this.key,
    });
  }

}