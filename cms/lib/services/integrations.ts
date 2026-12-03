import "server-only";
import { z } from "zod";
import { connectDB } from "@/lib/mongodb";
import { IntegrationSettings } from "@/models";
import { decryptSecret, encryptSecret } from "@/lib/security";
import { logActivity } from "@/lib/activity";
import type { SessionUser } from "@/lib/auth";

/**
 * Keys of outside services (Admin -> Settings -> Integrations). Keys are stored encrypted and never
 * sent back to the browser: the admin only sees whether one is saved. A key in the environment
 * (GOOGLE_PAGESPEED_API_KEY) is used when none is saved here.
 */
type Doc = { pagespeedKeyEnc?: string };

const schema = z.object({
  pagespeedKey: z.string().trim().max(200).regex(/^[A-Za-z0-9_-]*$/, "Use the key exactly as Google shows it (letters, digits, - and _).").optional(),
  clearPagespeedKey: z.boolean().optional(),
});

export async function getIntegrations() {
  await connectDB();
  const doc = await IntegrationSettings.findOne({ key: "global" }).select("+pagespeedKeyEnc").lean<Doc>();
  const saved = Boolean(doc?.pagespeedKeyEnc);
  return {
    pagespeed: {
      hasKey: saved,
      readable: !saved || decryptSecret(doc!.pagespeedKeyEnc) !== null,
      envConfigured: Boolean(process.env.GOOGLE_PAGESPEED_API_KEY),
      source: saved ? "admin" : process.env.GOOGLE_PAGESPEED_API_KEY ? "env" : "none",
    },
  };
}

export async function updateIntegrations(user: SessionUser, body: unknown) {
  const d = schema.parse(body);
  await connectDB();
  if (d.pagespeedKey) {
    await IntegrationSettings.updateOne({ key: "global" }, { $set: { pagespeedKeyEnc: encryptSecret(d.pagespeedKey) } }, { upsert: true });
    logActivity(user, "update", "settings", "integrations", "Saved the Google PageSpeed API key");
  } else if (d.clearPagespeedKey) {
    await IntegrationSettings.updateOne({ key: "global" }, { $unset: { pagespeedKeyEnc: 1 } });
    logActivity(user, "update", "settings", "integrations", "Removed the Google PageSpeed API key");
  }
  return getIntegrations();
}

/** The PageSpeed key to use: saved in the admin, else the environment variable, else none. */
export async function pagespeedKey(): Promise<string | null> {
  await connectDB();
  const doc = await IntegrationSettings.findOne({ key: "global" }).select("+pagespeedKeyEnc").lean<Doc>();
  return (doc?.pagespeedKeyEnc && decryptSecret(doc.pagespeedKeyEnc)) || process.env.GOOGLE_PAGESPEED_API_KEY || null;
}
