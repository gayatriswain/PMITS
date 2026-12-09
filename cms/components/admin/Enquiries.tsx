"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { Building2, CalendarClock, Download, Globe, Inbox, Link2, Mail, MessageSquareText, NotebookPen, Phone, Send, Tag, Trash2, UserCheck, Wallet } from "lucide-react";
import { api, qs } from "@/lib/client/api";
import { Avatar, Badge, Button, Card, EmptyState, Modal, PageHeader, Pagination, PerPage, SearchInput, Select, Spinner, fmtDate, useConfirm, usePerPage, useToast } from "./ui";

export const LEAD_STATUSES = ["new", "contacted", "in_progress", "qualified", "converted", "not_interested", "closed"];
const statusOpts = LEAD_STATUSES.map((s) => ({ value: s, label: s.replace(/_/g, " ").replace(/^./, (c) => c.toUpperCase()) }));
type Kind = "leads" | "proposals";
type Row = Record<string, unknown> & { _id: string; email: string; status: string; createdAt: string; assignedTo?: { _id: string; name: string } | null };

const who = (r: Row, kind: Kind) => (kind === "leads" ? (r.name as string) || r.email : `${r.firstName ?? ""} ${r.lastName ?? ""}`.trim() || r.email);

export function EnquiryList({ kind, canExport, canWrite = false, canDelete = false }: { kind: Kind; canExport: boolean; canWrite?: boolean; canDelete?: boolean }) {
  const toast = useToast();
  const [openId, setOpenId] = useState<string | null>(null);
  const [q, setQ] = useState("");
  const [page, setPage] = useState(1);
  const [limit, setLimit] = usePerPage(`enquiries:${kind}`);
  const [f, setF] = useState({ status: "", formType: "", from: "", to: "" });
  const [data, setData] = useState<{ items: Row[]; total: number; pages: number; formTypes: string[] } | null>(null);
  const label = kind === "leads" ? "Leads" : "Proposal requests";

  const load = useCallback(async () => {
    try {
      setData(await api(`/api/admin/enquiries/${kind}${qs({ q, page, limit, ...f })}`));
    } catch (e) {
      toast("error", (e as Error).message);
    }
  }, [kind, q, page, limit, f, toast]);
  useEffect(() => {
    // Defer to after render (fetch results update state asynchronously).
    const t = setTimeout(load, 0);
    return () => clearTimeout(t);
  }, [load]);

  return (
    <>
      <PageHeader
        title={label}
        description={kind === "leads" ? "Every enquiry submitted through the website forms." : "“Get My Free Proposal” requests."}
        crumbs={[{ label: "Dashboard", href: "/admin" }, { label }]}
        actions={canExport && <a href={`/api/admin/enquiries/${kind}/export${qs({ q, ...f })}`}><Button variant="secondary"><Download className="h-4 w-4" /> Export CSV</Button></a>}
      />
      <Card className="overflow-hidden [&>div]:p-0">
        <div className="flex flex-col flex-wrap gap-2 border-b border-slate-100 bg-slate-50/50 p-4 lg:flex-row lg:items-center">
          <SearchInput value={q} onChange={(v) => { setQ(v); setPage(1); }} placeholder="Name, email, phone, message…" />
          <Select label="Status" value={f.status} onChange={(v) => { setF({ ...f, status: v }); setPage(1); }} options={[{ value: "", label: "All statuses" }, ...statusOpts]} />
          {kind === "leads" && data && (
            <Select label="Form" value={f.formType} onChange={(v) => { setF({ ...f, formType: v }); setPage(1); }} options={[{ value: "", label: "All forms" }, ...data.formTypes.map((t) => ({ value: t, label: t }))]} />
          )}
          <label className="flex items-center gap-1.5 text-xs text-slate-500">From <input type="date" value={f.from} onChange={(e) => { setF({ ...f, from: e.target.value }); setPage(1); }} className="h-10 rounded-xl border border-slate-200 px-2 text-sm" /></label>
          <label className="flex items-center gap-1.5 text-xs text-slate-500">To <input type="date" value={f.to} onChange={(e) => { setF({ ...f, to: e.target.value }); setPage(1); }} className="h-10 rounded-xl border border-slate-200 px-2 text-sm" /></label>
          <PerPage value={limit} onChange={(n) => { setLimit(n); setPage(1); }} />
        </div>
        {!data ? (
          <Spinner />
        ) : data.items.length === 0 ? (
          <EmptyState icon={<Inbox className="h-6 w-6" />} title="No enquiries found" text="New website enquiries appear here automatically." />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-slate-50 text-left text-xs font-medium uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="px-4 py-2.5">Contact</th>
                  <th className="px-4 py-2.5">{kind === "leads" ? "Form / page" : "Location"}</th>
                  <th className="px-4 py-2.5">Message</th>
                  <th className="px-4 py-2.5">Status</th>
                  <th className="px-4 py-2.5">Assigned</th>
                  <th className="px-4 py-2.5">Received</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {data.items.map((r) => (
                  <tr
                    key={r._id}
                    tabIndex={0}
                    role="button"
                    onClick={() => setOpenId(r._id)}
                    onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), setOpenId(r._id))}
                    className={`cursor-pointer hover:bg-slate-50/60 focus-visible:bg-slate-50 focus-visible:outline-none ${r.status === "new" ? "bg-teal-50/30" : ""}`}
                  >
                    <td className="px-4 py-2.5">
                      <div className="group flex items-center gap-3">
                        <Avatar name={who(r, kind)} />
                        <span className="min-w-0">
                          <span className="block truncate font-semibold text-slate-900 group-hover:text-teal">{who(r, kind)}</span>
                          <span className="block truncate text-xs text-slate-500">{r.email}</span>
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-2.5 text-xs text-slate-600">{kind === "leads" ? <>{String(r.formType)}<br /><span className="text-slate-400">{String(r.source ?? "")}</span></> : String(r.location ?? "")}</td>
                    <td className="max-w-xs px-4 py-2.5 text-xs text-slate-500"><span className="line-clamp-2">{String(r.message ?? "—")}</span></td>
                    <td className="px-4 py-2.5"><Badge value={r.status} /></td>
                    <td className="px-4 py-2.5 text-xs text-slate-600">{r.assignedTo?.name ?? "—"}</td>
                    <td className="whitespace-nowrap px-4 py-2.5 text-xs text-slate-500">{fmtDate(r.createdAt, true)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        {data && <Pagination page={page} pages={data.pages} total={data.total} onPage={setPage} limit={limit} onLimit={(n) => { setLimit(n); setPage(1); }} />}
      </Card>
      {openId && (
        <Modal title="Enquiry details" size="xl" onClose={() => setOpenId(null)}>
          <EnquiryDetail
            kind={kind}
            id={openId}
            canWrite={canWrite}
            canDelete={canDelete}
            embedded
            onChanged={load}
            onDeleted={() => { setOpenId(null); load(); }}
          />
        </Modal>
      )}
    </>
  );
}

const TONES = {
  teal: "bg-teal-50/70 text-teal-700 ring-teal-100",
  sky: "bg-sky-50 text-sky-700 ring-sky-100",
  emerald: "bg-emerald-50 text-emerald-700 ring-emerald-100",
  violet: "bg-violet-50 text-violet-700 ring-violet-100",
  amber: "bg-amber-50 text-amber-700 ring-amber-100",
  slate: "bg-slate-50 text-slate-500 ring-slate-100",
};
function Tile({ icon, label, children, tone = "slate", wide }: { icon: React.ReactNode; label: string; children: React.ReactNode; tone?: keyof typeof TONES; wide?: boolean }) {
  return (
    <div className={`flex items-start gap-3 rounded-xl border border-slate-100 bg-slate-50/60 p-3 ${wide ? "sm:col-span-2" : ""}`}>
      <span className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ring-1 ring-inset ${TONES[tone]}`}>{icon}</span>
      <div className="min-w-0">
        <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">{label}</p>
        <div className="mt-0.5 break-words text-sm font-medium text-slate-800">{children}</div>
      </div>
    </div>
  );
}
function Panel({ icon, title, tone, children }: { icon: React.ReactNode; title: string; tone: keyof typeof TONES; children: React.ReactNode }) {
  return (
    <section className="rounded-2xl border border-slate-100 bg-white p-4 shadow-[0_1px_2px_rgba(15,23,42,0.03)] sm:p-5">
      <h3 className="mb-3.5 flex items-center gap-2 text-sm font-semibold text-slate-800">
        <span className={`flex h-7 w-7 items-center justify-center rounded-lg ring-1 ring-inset ${TONES[tone]}`}>{icon}</span>
        {title}
      </h3>
      {children}
    </section>
  );
}

export function EnquiryDetail({ kind, id, canWrite, canDelete, embedded = false, onChanged, onDeleted }: { kind: Kind; id: string; canWrite: boolean; canDelete: boolean; embedded?: boolean; onChanged?: () => void; onDeleted?: () => void }) {
  const router = useRouter();
  const toast = useToast();
  const confirm = useConfirm();
  const [r, setR] = useState<Row | null>(null);
  const [staff, setStaff] = useState<{ _id: string; name: string }[]>([]);
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    api<Row>(`/api/admin/enquiries/${kind}/${id}`).then(setR).catch((e) => toast("error", e.message));
    api<{ _id: string; name: string }[]>("/api/admin/users?assignable=1").then(setStaff).catch(() => {});
  }, [kind, id, toast]);

  const update = async (body: Record<string, unknown>, msg: string) => {
    setBusy(true);
    try {
      setR(await api<Row>(`/api/admin/enquiries/${kind}/${id}`, { method: "PATCH", json: body }));
      toast("success", msg);
      onChanged?.();
      return true;
    } catch (e) {
      toast("error", (e as Error).message);
      return false;
    } finally {
      setBusy(false);
    }
  };

  if (!r) return <Spinner />;
  const label = kind === "leads" ? "Leads" : "Proposal requests";
  const rows: [string, unknown][] =
    kind === "leads"
      ? [["Form", r.formType], ["Page", r.source], ["Page URL", r.sourceUrl], ["Company", r.company], ["Website", r.website], ["Service", r.service], ["Budget", r.budget]]
      : [["Location", r.location], ["Source", r.source]];
  const details = r.details ? Object.entries(r.details as Record<string, string>) : [];
  const utm = r.utm ? Object.entries(r.utm as Record<string, string>).filter(([, v]) => v) : [];
  const notes = (r.notes as { _id: string; body: string; authorName?: string; createdAt: string }[]) ?? [];

  const actionButtons = (
    <>
      <a href={`mailto:${r.email}`}><Button variant="secondary"><Mail className="h-4 w-4" /> Email</Button></a>
      {r.phone ? <a href={`tel:${String(r.phone)}`}><Button variant="secondary"><Phone className="h-4 w-4" /> Call</Button></a> : null}
      {canDelete && (
        <Button
          variant="ghost"
          className="text-rose-600 hover:bg-rose-50"
          onClick={async () => {
            if (!(await confirm({ title: "Delete this enquiry?", body: "It will be removed permanently.", confirmLabel: "Delete", danger: true }))) return;
            try {
              await api(`/api/admin/enquiries/${kind}/${id}`, { method: "DELETE" });
              toast("success", "Enquiry deleted");
              if (onDeleted) onDeleted();
              else router.replace(`/admin/${kind}`);
            } catch (e) {
              toast("error", (e as Error).message);
            }
          }}
        >
          <Trash2 className="h-4 w-4" /> Delete
        </Button>
      )}
    </>
  );

  if (embedded) {
    const iconOf: Record<string, [React.ReactNode, keyof typeof TONES]> = {
      Form: [<Tag key="i" className="h-4 w-4" />, "teal"],
      Page: [<Link2 key="i" className="h-4 w-4" />, "sky"],
      "Page URL": [<Globe key="i" className="h-4 w-4" />, "sky"],
      Company: [<Building2 key="i" className="h-4 w-4" />, "violet"],
      Website: [<Globe key="i" className="h-4 w-4" />, "sky"],
      Service: [<Tag key="i" className="h-4 w-4" />, "teal"],
      Budget: [<Wallet key="i" className="h-4 w-4" />, "emerald"],
      Location: [<Globe key="i" className="h-4 w-4" />, "sky"],
      Source: [<Link2 key="i" className="h-4 w-4" />, "sky"],
    };
    return (
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-teal-100 bg-gradient-to-r from-teal-50 via-white to-sky-50 p-4">
          <div className="flex min-w-0 items-center gap-3.5">
            <Avatar name={who(r, kind)} />
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <p className="truncate text-base font-semibold text-slate-900">{who(r, kind)}</p>
                <Badge value={r.status} />
              </div>
              <p className="mt-0.5 flex items-center gap-1.5 text-xs text-slate-500"><CalendarClock className="h-3.5 w-3.5" /> Received {fmtDate(r.createdAt, true)}</p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">{actionButtons}</div>
        </div>

        <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_290px]">
          <div className="space-y-5">
            <Panel icon={<Mail className="h-4 w-4" />} title="Contact & enquiry" tone="teal">
              <div className="grid gap-2.5 sm:grid-cols-2">
                <Tile icon={<Mail className="h-4 w-4" />} label="Email" tone="teal"><a href={`mailto:${r.email}`} className="hover:text-teal">{r.email}</a></Tile>
                <Tile icon={<Phone className="h-4 w-4" />} label="Phone" tone="emerald">{r.phone ? <a href={`tel:${String(r.phone)}`} className="hover:text-teal">{String(r.phone)}</a> : "—"}</Tile>
                {rows.filter(([, v]) => v).map(([k, v]) => {
                  const [ic, tone] = iconOf[k] ?? [<Tag key="i" className="h-4 w-4" />, "slate" as const];
                  return <Tile key={k} icon={ic} label={k} tone={tone} wide={k === "Page URL"}>{String(v)}</Tile>;
                })}
                {details.map(([k, v]) => (
                  <Tile key={k} icon={<Tag className="h-4 w-4" />} label={k}>{v}</Tile>
                ))}
              </div>
              {utm.length > 0 && <p className="mt-3 text-xs text-slate-400">Campaign: {utm.map(([k, v]) => `${k}=${v}`).join(" · ")}</p>}
            </Panel>

            <Panel icon={<MessageSquareText className="h-4 w-4" />} title="Message" tone="amber">
              <div className="rounded-xl border border-amber-100 bg-amber-50/50 p-4">
                <p className="whitespace-pre-wrap text-sm leading-relaxed text-slate-700">{r.message ? String(r.message) : <span className="text-slate-400">No message was left.</span>}</p>
              </div>
            </Panel>
          </div>

          <div className="space-y-5">
            <Panel icon={<UserCheck className="h-4 w-4" />} title="Status & owner" tone="violet">
              <div className="space-y-3.5">
                <label className="block">
                  <span className="mb-1.5 block text-xs font-medium text-slate-500">Status</span>
                  <Select className="w-full" value={r.status} onChange={(v) => update({ status: v }, "Status updated")} options={statusOpts} />
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-xs font-medium text-slate-500">Assigned to</span>
                  <Select className="w-full" value={r.assignedTo?._id ?? ""} onChange={(v) => update({ assignedTo: v || null }, "Assignment updated")} options={[{ value: "", label: "Unassigned" }, ...staff.map((s) => ({ value: s._id, label: s.name }))]} />
                </label>
                {!canWrite && <p className="text-xs text-slate-500">Your role can view enquiries but not change them.</p>}
              </div>
            </Panel>

            <Panel icon={<NotebookPen className="h-4 w-4" />} title={`Internal notes (${notes.length})`} tone="sky">
              {notes.length === 0 && <p className="text-sm text-slate-400">No notes yet.</p>}
              <ul className="space-y-2.5">
                {notes.map((n) => (
                  <li key={n._id} className="rounded-xl border border-sky-100 bg-sky-50/40 p-3">
                    <p className="whitespace-pre-wrap text-sm text-slate-700">{n.body}</p>
                    <p className="mt-1 text-[11px] text-slate-400">{n.authorName} · {fmtDate(n.createdAt, true)}</p>
                  </li>
                ))}
              </ul>
              {canWrite && (
                <div className="mt-3">
                  <textarea value={note} onChange={(e) => setNote(e.target.value)} rows={3} maxLength={4000} placeholder="Add a note for the team…" className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-teal focus:ring-2 focus:ring-teal/15" />
                  <Button className="mt-2" size="sm" loading={busy} disabled={!note.trim()} onClick={async () => (await update({ note }, "Note added")) && setNote("")}>
                    <Send className="h-4 w-4" /> Add note
                  </Button>
                </div>
              )}
            </Panel>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      <PageHeader
        title={who(r, kind)}
        description={`Received ${fmtDate(r.createdAt, true)}`}
        crumbs={[{ label: "Dashboard", href: "/admin" }, { label, href: `/admin/${kind}` }, { label: "Details" }]}
        actions={actionButtons}
      />
      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_340px]">
        <div className="space-y-6">
          <Card title="Enquiry">
            <dl className="grid gap-x-6 gap-y-3 text-sm sm:grid-cols-2">
              <div><dt className="text-xs text-slate-500">Email</dt><dd className="font-medium text-slate-800">{r.email}</dd></div>
              <div><dt className="text-xs text-slate-500">Phone</dt><dd className="text-slate-800">{String(r.phone ?? "—")}</dd></div>
              {rows.filter(([, v]) => v).map(([k, v]) => (
                <div key={k}><dt className="text-xs text-slate-500">{k}</dt><dd className="break-words text-slate-800">{String(v)}</dd></div>
              ))}
              {details.map(([k, v]) => (
                <div key={k}><dt className="text-xs capitalize text-slate-500">{k}</dt><dd className="break-words text-slate-800">{v}</dd></div>
              ))}
            </dl>
            {r.message ? (
              <div className="mt-4 rounded-lg bg-slate-50 p-4">
                <p className="text-xs font-medium text-slate-500">Message</p>
                <p className="mt-1 whitespace-pre-wrap text-sm text-slate-800">{String(r.message)}</p>
              </div>
            ) : null}
            {utm.length > 0 && (
              <p className="mt-4 text-xs text-slate-500">Campaign: {utm.map(([k, v]) => `${k}=${v}`).join(" · ")}</p>
            )}
          </Card>
          <Card title={`Internal notes (${notes.length})`}>
            {notes.length === 0 && <p className="text-sm text-slate-500">No notes yet.</p>}
            <ul className="space-y-3">
              {notes.map((n) => (
                <li key={n._id} className="rounded-lg border border-slate-100 bg-slate-50/50 p-3">
                  <p className="whitespace-pre-wrap text-sm text-slate-700">{n.body}</p>
                  <p className="mt-1 text-xs text-slate-400">{n.authorName} · {fmtDate(n.createdAt, true)}</p>
                </li>
              ))}
            </ul>
            {canWrite && (
              <div className="mt-4">
                <textarea value={note} onChange={(e) => setNote(e.target.value)} rows={3} maxLength={4000} placeholder="Add a note for the team (not visible to the client)…" className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-teal focus:ring-2 focus:ring-teal/15" />
                <Button className="mt-2" size="sm" loading={busy} disabled={!note.trim()} onClick={async () => (await update({ note }, "Note added")) && setNote("")}>
                  <Send className="h-4 w-4" /> Add note
                </Button>
              </div>
            )}
          </Card>
        </div>
        <Card title="Status & owner">
          <div className="space-y-4">
            <label className="block">
              <span className="mb-1.5 block text-sm font-medium text-slate-700">Status</span>
              <Select className="w-full" value={r.status} onChange={(v) => update({ status: v }, "Status updated")} options={statusOpts} />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-sm font-medium text-slate-700">Assigned to</span>
              <Select className="w-full" value={r.assignedTo?._id ?? ""} onChange={(v) => update({ assignedTo: v || null }, "Assignment updated")} options={[{ value: "", label: "Unassigned" }, ...staff.map((s) => ({ value: s._id, label: s.name }))]} />
            </label>
            {!canWrite && <p className="text-xs text-slate-500">Your role can view enquiries but not change them.</p>}
          </div>
        </Card>
      </div>
    </>
  );
}
