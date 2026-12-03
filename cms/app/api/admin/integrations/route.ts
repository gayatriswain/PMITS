import { handle, ok } from "@/lib/api";
import { requireUser } from "@/lib/auth";
import { getIntegrations, updateIntegrations } from "@/lib/services/integrations";

/** Settings -> Integrations (API keys of outside services; keys are never returned). */
export const GET = handle(async (req: Request) => {
  await requireUser(req, "settings.write");
  return ok(await getIntegrations());
});

export const PUT = handle(async (req: Request) => {
  const user = await requireUser(req, "settings.write");
  return ok(await updateIntegrations(user, await req.json().catch(() => ({}))), "Integrations saved");
});
