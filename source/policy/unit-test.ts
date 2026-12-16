import { describeMailPolicy } from "@sharadox/test-web-library/mail-policy-suite";

// The policy and how Vercel serves it. `mail-policy-create` writes the domain; keep `mx` in step with its MX records.
describeMailPolicy({
  root: new URL("../../", import.meta.url),
  domain: "micaelpires.com",
  mx: ["mail.protonmail.ch", "mailsec.protonmail.ch"],
});
