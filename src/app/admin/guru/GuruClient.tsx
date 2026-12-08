"use client";
import { useState, type ReactNode } from "react";

interface Penugasan {
  namaUnit: string;
  jenisKoko: string;
  peranan: string;
}
interface G {
  id: string;
  nama: string;
  email: string | null;
  jawatanKoko: string;
  statusAktif: boolean;
  penasihatKelab: Penugasan[];
}
type UnitOptions = Record<"Sukan" | "Kelab" | "Uniform" | "Perkhidmatan", string[]>;
interface GuruDict {
  jawatanKoko: { guruPenasihat: string; guruPemantau: string; penolongKetuaGP: string; ketuaGP: string; penolongSU: string; pemantauKUPP: string; penyelaras: string; ketuaUnitKoko: string };
  kategori: { kelab: string; sukan: string; uniform: string; perkhidmatan: string };
  peranan: { penasihat: string; ketuaPenasihat: string; penolongKetuaGP: string; pemantau: string };
  statusAktif: string; unitDiselia: string; noUnitAssigned: string; unitNamePlaceholder: string; addUnit: string;
  deleteConfirmTpl: string; deleteFailed: string; networkError: string;
  saved: string; save: string; deleteBtn: string; deleting: string;
}

const AVATAR_PALETTE = [
  "bg-blue-100 text-blue-700", "bg-emerald-100 text-emerald-700", "bg-amber-100 text-amber-700",
  "bg-violet-100 text-violet-700", "bg-rose-100 text-rose-700", "bg-cyan-100 text-cyan-700",
];
function avatarColor(id: string) {
  let h = 0;
  for (const c of id) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return AVATAR_PALETTE[h % AVATAR_PALETTE.length];
}
function initials(nama: string) {
  const parts = nama.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function IconPlus() {
  return <svg viewBox="0 0 20 20" fill="currentColor" className="h-3.5 w-3.5"><path d="M10 4a1 1 0 011 1v4h4a1 1 0 110 2h-4v4a1 1 0 11-2 0v-4H5a1 1 0 110-2h4V5a1 1 0 011-1z" /></svg>;
}
function IconClose() {
  return <svg viewBox="0 0 20 20" fill="currentColor" className="h-3 w-3"><path fillRule="evenodd" d="M4.3 4.3a1 1 0 011.4 0L10 8.6l4.3-4.3a1 1 0 111.4 1.4L11.4 10l4.3 4.3a1 1 0 01-1.4 1.4L10 11.4l-4.3 4.3a1 1 0 01-1.4-1.4L8.6 10 4.3 5.7a1 1 0 010-1.4z" clipRule="evenodd" /></svg>;
}
function IconCheck() {
  return <svg viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4"><path fillRule="evenodd" d="M16.7 5.3a1 1 0 010 1.4l-7.4 7.4a1 1 0 01-1.4 0L3.3 9.5a1 1 0 111.4-1.4l3.9 3.9 6.7-6.7a1 1 0 011.4 0z" clipRule="evenodd" /></svg>;
}
function IconKey() {
  return <svg viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4"><path d="M15.5 2a4.5 4.5 0 00-4.42 5.34L2 16.4V19h2.6l1-1h1.9v-1.9h1.9l1.32-1.32A4.5 4.5 0 1015.5 2zm1 3a1 1 0 110 2 1 1 0 010-2z" /></svg>;
}
function IconPencil() {
  return <svg viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4"><path d="M13.6 2.6a2 2 0 012.8 0l1 1a2 2 0 010 2.8L8 15.8 3 17l1.2-5L13.6 2.6zM12.2 6L5.9 12.3l-.5 2.3 2.3-.5L14 7.8 12.2 6z" /></svg>;
}
function IconTrash() {
  return <svg viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4"><path fillRule="evenodd" d="M8 2a1 1 0 00-1 1v1H4a1 1 0 100 2h.5l.7 10.1A2 2 0 007.2 18h5.6a2 2 0 002-1.9L15.5 6h.5a1 1 0 100-2h-3V3a1 1 0 00-1-1H8zm-.5 6a.75.75 0 011.5 0v6a.75.75 0 01-1.5 0V8zm4 0a.75.75 0 011.5 0v6a.75.75 0 01-1.5 0V8z" clipRule="evenodd" /></svg>;
}
function IconSave() {
  return <svg viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4"><path d="M4 3a1 1 0 00-1 1v12a1 1 0 001 1h12a1 1 0 001-1V6.41a1 1 0 00-.29-.7l-2.42-2.42A1 1 0 0013.59 3H4zm1 2h7v3H6V5H5zm9.5 10.5H5V11h9.5v4.5zM12 5.5a.5.5 0 01.5-.5H14v2.5a.5.5 0 01-.5.5H12v-2.5z" /></svg>;
}
function IconSpinner() {
  return <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4 animate-spin"><circle cx="10" cy="10" r="7.5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="35 100" /></svg>;
}

function IconBtn({ onClick, disabled, title, tone, children }: { onClick: () => void; disabled?: boolean; title: string; tone: "brand" | "slate" | "amber" | "red"; children: ReactNode }) {
  const tones = {
    slate: "bg-slate-50 text-slate-600 ring-slate-200 hover:bg-slate-700 hover:text-white",
    brand: "bg-brand-light text-brand-dark ring-brand/20 hover:bg-brand hover:text-white",
    amber: "bg-amber-50 text-amber-700 ring-amber-200 hover:bg-amber-500 hover:text-white",
    red: "bg-red-50 text-red-600 ring-red-200 hover:bg-red-600 hover:text-white",
  };
  return (
    <button onClick={onClick} disabled={disabled} title={title}
      className={`inline-flex h-8 w-8 items-center justify-center rounded-full ring-1 transition disabled:cursor-not-allowed disabled:opacity-50 ${tones[tone]}`}>
      {children}
    </button>
  );
}

type Edit = { id: string; nama: string; email: string; kataLaluan: string };

function EditAkaunModal({ edit, setEdit, onSaved }: { edit: Edit; setEdit: (e: Edit | null) => void; onSaved: (e: Edit) => void }) {
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const inp = "w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-700 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20";

  async function simpan(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError(null);
    try {
      const res = await fetch(`/api/admin/guru/${edit.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nama: edit.nama, email: edit.email, ...(edit.kataLaluan ? { kataLaluan: edit.kataLaluan } : {}) }),
      });
      const j = await res.json().catch(() => ({}));
      if (!res.ok) { setError(j.message ?? "Gagal menyimpan."); return; }
      onSaved(edit);
      setEdit(null);
    } catch {
      setError("Ralat rangkaian.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4" onClick={() => setEdit(null)}>
      <form onSubmit={simpan} onClick={(e) => e.stopPropagation()} className="w-full max-w-md space-y-4 rounded-2xl bg-white p-5 shadow-xl">
        <p className="text-base font-semibold text-slate-800">Kemaskini Akaun Guru</p>
        <label className="block space-y-1">
          <span className="text-xs font-medium text-slate-600">Nama</span>
          <input value={edit.nama} onChange={(e) => setEdit({ ...edit, nama: e.target.value })} className={inp} required />
        </label>
        <label className="block space-y-1">
          <span className="text-xs font-medium text-slate-600">Email</span>
          <input type="email" value={edit.email} onChange={(e) => setEdit({ ...edit, email: e.target.value })} className={inp} required />
        </label>
        <label className="block space-y-1">
          <span className="text-xs font-medium text-slate-600">Kata laluan baru</span>
          <input type="text" value={edit.kataLaluan} onChange={(e) => setEdit({ ...edit, kataLaluan: e.target.value })} className={inp}
            placeholder="Biarkan kosong jika tidak ditukar" minLength={6} autoComplete="new-password" />
          <span className="block text-xs text-slate-400">Guru akan diminta menukar kata laluan ini semasa log masuk.</span>
        </label>
        {error && <p className="rounded-lg bg-red-50 px-3 py-2 text-xs text-red-600">{error}</p>}
        <div className="flex justify-end gap-2">
          <button type="button" onClick={() => setEdit(null)} className="rounded-lg px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100">Batal</button>
          <button type="submit" disabled={saving}
            className="inline-flex items-center gap-1.5 rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-white hover:bg-brand-hover disabled:opacity-50">
            {saving ? <IconSpinner /> : <IconSave />}Simpan
          </button>
        </div>
      </form>
    </div>
  );
}

export function GuruClient({ guru: initial, unitOptions, t }: { guru: G[]; unitOptions: UnitOptions; t: GuruDict }) {
  const JAWATAN = [
    { v: "GuruPenasihat", l: t.jawatanKoko.guruPenasihat },
    { v: "GuruPemantau", l: t.jawatanKoko.guruPemantau },
    { v: "PenolongKetuaGP", l: t.jawatanKoko.penolongKetuaGP },
    { v: "KetuaGP", l: t.jawatanKoko.ketuaGP },
    { v: "PemantauKUPP", l: t.jawatanKoko.pemantauKUPP },
    { v: "Penyelaras", l: t.jawatanKoko.penyelaras },
    { v: "KetuaUnitKoko", l: t.jawatanKoko.ketuaUnitKoko },
  ];
  const JENIS = [
    { v: "Kelab", l: t.kategori.kelab }, { v: "Sukan", l: t.kategori.sukan }, { v: "Uniform", l: t.kategori.uniform },
    { v: "Perkhidmatan", l: t.kategori.perkhidmatan },
  ];
  const PERANAN = [
    { v: "Penasihat", l: t.peranan.penasihat },
    { v: "KetuaPenasihat", l: t.peranan.ketuaPenasihat },
    { v: "PenolongKetuaGP", l: t.peranan.penolongKetuaGP },
    { v: "Pemantau", l: t.peranan.pemantau },
  ];
  const [rows, setRows] = useState<G[]>(initial);
  const [savingIds, setSavingIds] = useState<Set<string>>(new Set());
  const [savedIds, setSavedIds] = useState<Set<string>>(new Set());
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [resettingId, setResettingId] = useState<string | null>(null);
  const [savingAll, setSavingAll] = useState(false);
  const [lastSavedAt, setLastSavedAt] = useState<Date | null>(null);
  const [edit, setEdit] = useState<Edit | null>(null);
  const [hasilReset, setHasilReset] = useState<{ nama: string; username: string; kataLaluan: string } | null>(null);
  // Carian: tapis ikut nama, emel atau unit diselia (tidak sensitif huruf besar/kecil).
  const [cari, setCari] = useState("");
  const kunci = cari.trim().toLowerCase();
  const [hanyaPemantau, setHanyaPemantau] = useState(false);
  const [tunjukRingkasan, setTunjukRingkasan] = useState(false);
  const adaPantauan = (g: G) => g.jawatanKoko === "GuruPemantau" || g.penasihatKelab.some((u) => u.peranan === "Pemantau");
  const paparan = rows
    .filter((g) => !hanyaPemantau || adaPantauan(g))
    .filter((g) => !kunci ||
      [g.nama, g.email ?? "", ...g.penasihatKelab.map((p) => p.namaUnit)].join(" ").toLowerCase().includes(kunci));

  // Ringkasan pemantauan: unit Sukan/Kelab/Uniform -> guru pemantau aktif, ikut
  // keadaan semasa borang (termasuk perubahan belum disimpan) — untuk urusan ganti.
  const ringkasan = (["Sukan", "Kelab", "Uniform"] as const).map((jenis) => ({
    jenis,
    units: (unitOptions[jenis] ?? []).map((namaUnit) => ({
      namaUnit,
      pemantau: rows
        .filter((g) => g.statusAktif && g.penasihatKelab.some((u) => u.peranan === "Pemantau" && u.namaUnit === namaUnit))
        .map((g) => g.nama),
    })),
  }));
  const bilTiadaPemantau = ringkasan.flatMap((b) => b.units).filter((u) => u.pemantau.length === 0).length;

  function pilihanUnit(jenis: string, semasa: string): string[] {
    const asas = unitOptions[jenis as keyof UnitOptions] ?? [];
    return semasa && !asas.includes(semasa) ? [semasa, ...asas] : asas;
  }

  function upd(id: string, field: "jawatanKoko" | "statusAktif", value: string | boolean) {
    setRows((r) => r.map((g) => (g.id === id ? { ...g, [field]: value } : g)));
  }
  function updUnit(id: string, i: number, field: keyof Penugasan, value: string) {
    setRows((r) =>
      r.map((g) =>
        g.id === id
          ? { ...g, penasihatKelab: g.penasihatKelab.map((u, j) => (j === i ? { ...u, [field]: value } : u)) }
          : g
      )
    );
  }
  function updUnitJenis(id: string, i: number, value: string) {
    setRows((r) =>
      r.map((g) =>
        g.id === id
          ? { ...g, penasihatKelab: g.penasihatKelab.map((u, j) => (j === i ? { ...u, jenisKoko: value, namaUnit: "" } : u)) }
          : g
      )
    );
  }
  function tambahUnit(id: string, peranan = "Penasihat") {
    setRows((r) =>
      r.map((g) =>
        g.id === id
          ? { ...g, penasihatKelab: [...g.penasihatKelab, { namaUnit: "", jenisKoko: peranan === "Pemantau" ? "Sukan" : "Kelab", peranan }] }
          : g
      )
    );
  }
  function buangUnit(id: string, i: number) {
    setRows((r) =>
      r.map((g) => (g.id === id ? { ...g, penasihatKelab: g.penasihatKelab.filter((_, j) => j !== i) } : g))
    );
  }

  async function simpan(g: G) {
    setSavingIds((s) => new Set(s).add(g.id));
    setSavedIds((s) => { const n = new Set(s); n.delete(g.id); return n; });
    try {
      const res = await fetch(`/api/admin/guru/${g.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          jawatanKoko: g.jawatanKoko,
          statusAktif: g.statusAktif,
          penasihatKelab: g.penasihatKelab.filter((u) => u.namaUnit.trim().length > 0),
        }),
      });
      if (res.ok) {
        setLastSavedAt(new Date());
        setSavedIds((s) => new Set(s).add(g.id));
        setTimeout(() => setSavedIds((s) => { const n = new Set(s); n.delete(g.id); return n; }), 1500);
      }
      return res.ok;
    } finally {
      setSavingIds((s) => { const n = new Set(s); n.delete(g.id); return n; });
    }
  }

  async function simpanSemua() {
    setSavingAll(true);
    try {
      await Promise.all(rows.map((g) => simpan(g)));
    } finally {
      setSavingAll(false);
    }
  }

  async function padam(g: G) {
    if (!window.confirm(t.deleteConfirmTpl.replace("{nama}", g.nama))) {
      return;
    }
    setDeletingId(g.id);
    try {
      const res = await fetch(`/api/admin/guru/${g.id}`, { method: "DELETE" });
      if (res.ok) {
        setRows((r) => r.filter((x) => x.id !== g.id));
      } else {
        const j = await res.json().catch(() => ({}));
        window.alert(j.message ?? t.deleteFailed);
      }
    } catch {
      window.alert(t.networkError);
    } finally {
      setDeletingId(null);
    }
  }

  async function resetKataLaluan(g: G) {
    if (!window.confirm(`Reset kata laluan "${g.nama}"?\n\nKata laluan baru akan dijana. Guru dipaksa menukar kata laluan semasa log masuk berikutnya.`)) {
      return;
    }
    setResettingId(g.id);
    try {
      const res = await fetch(`/api/admin/guru/${g.id}/reset-kata-laluan`, { method: "POST" });
      const j = await res.json().catch(() => ({}));
      if (res.ok) setHasilReset({ nama: g.nama, username: j.data.username, kataLaluan: j.data.kataLaluan });
      else window.alert(j.message ?? "Gagal reset kata laluan.");
    } catch {
      window.alert(t.networkError);
    } finally {
      setResettingId(null);
    }
  }

  const sel = "rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-sm text-slate-700 transition hover:border-slate-400 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20";

  return (
    <div className="rounded-2xl bg-white shadow-sm ring-1 ring-slate-200">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-4 py-3">
        <div className="min-w-0">
          <p className="flex flex-wrap items-center gap-2 text-sm font-semibold text-slate-700">
            Senarai Guru
            <span className="rounded-full bg-brand/10 px-2.5 py-0.5 text-xs font-bold text-brand ring-1 ring-brand/20" title="Jumlah keseluruhan guru">
              Jumlah: {rows.length} guru
            </span>
            <span className="text-xs font-medium text-slate-500">
              {rows.filter((g) => g.statusAktif).length} aktif · {rows.filter((g) => !g.statusAktif).length} tidak aktif
            </span>
          </p>
          <p className="text-xs text-slate-400">
            {lastSavedAt
              ? `Terakhir disimpan: ${lastSavedAt.toLocaleDateString("ms-MY", { day: "numeric", month: "short", year: "numeric" })}, ${lastSavedAt.toLocaleTimeString("ms-MY", { hour: "2-digit", minute: "2-digit" })}`
              : "Belum disimpan lagi"}
          </p>
        </div>
        <div className="relative w-full sm:w-72">
          <input
            type="search"
            value={cari}
            onChange={(e) => setCari(e.target.value)}
            placeholder="Cari nama guru, emel atau unit…"
            aria-label="Cari guru"
            className="w-full rounded-lg border border-slate-300 bg-white py-2 pl-8 pr-3 text-sm text-slate-700 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
          />
          <svg viewBox="0 0 20 20" fill="currentColor" className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" aria-hidden="true">
            <path fillRule="evenodd" d="M8.5 3a5.5 5.5 0 014.38 8.82l3.65 3.65a.75.75 0 11-1.06 1.06l-3.65-3.65A5.5 5.5 0 118.5 3zm0 1.5a4 4 0 100 8 4 4 0 000-8z" clipRule="evenodd" />
          </svg>
          {kunci && (
            <p className="mt-1 text-[11px] text-slate-400">{paparan.length} / {rows.length} guru</p>
          )}
        </div>
        <button onClick={simpanSemua} disabled={savingAll}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-brand px-4 py-2 text-xs font-semibold text-white transition hover:bg-brand-hover disabled:cursor-not-allowed disabled:opacity-50">
          {savingAll ? <IconSpinner /> : <IconSave />}
          {savingAll ? "Menyimpan…" : "Simpan Semua"}
        </button>
      </div>
      <div className="border-b border-slate-200 px-4 py-2.5">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <button type="button" onClick={() => setTunjukRingkasan((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-lg bg-violet-50 px-3 py-1.5 font-semibold text-violet-700 ring-1 ring-violet-200 transition hover:bg-violet-100">
            👁 Ringkasan Pemantauan {tunjukRingkasan ? "▲" : "▼"}
          </button>
          {bilTiadaPemantau > 0 && (
            <span className="rounded-md bg-amber-50 px-2 py-1 font-semibold text-amber-700 ring-1 ring-amber-200">
              ⚠ {bilTiadaPemantau} unit tiada pemantau
            </span>
          )}
          <label className="ml-auto inline-flex cursor-pointer select-none items-center gap-1.5 text-slate-600">
            <input type="checkbox" checked={hanyaPemantau} onChange={(e) => setHanyaPemantau(e.target.checked)} className="h-3.5 w-3.5 accent-violet-600" />
            Guru Pemantau sahaja
          </label>
        </div>
        {tunjukRingkasan && (
          <div className="mt-3 grid gap-3 md:grid-cols-3">
            {ringkasan.map((b) => (
              <div key={b.jenis} className="rounded-xl ring-1 ring-slate-200">
                <p className="border-b border-slate-100 bg-slate-50 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                  {JENIS.find((j) => j.v === b.jenis)?.l ?? b.jenis}
                </p>
                <ul className="divide-y divide-slate-100 text-xs">
                  {b.units.map((u) => (
                    <li key={u.namaUnit} className="px-3 py-1.5">
                      <p className="font-medium text-slate-700">{u.namaUnit}</p>
                      {u.pemantau.length ? (
                        <div className="mt-0.5 flex flex-wrap gap-1">
                          {u.pemantau.map((n) => (
                            <button key={n} type="button" onClick={() => setCari(n.toLowerCase())} title="Tapis senarai kepada guru ini"
                              className="rounded-full bg-violet-50 px-2 py-0.5 text-[11px] text-violet-700 ring-1 ring-violet-200 hover:bg-violet-100">
                              {n}
                            </button>
                          ))}
                        </div>
                      ) : (
                        <p className="mt-0.5 text-[11px] font-semibold text-amber-600">⚠ Tiada pemantau</p>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}
      </div>
      <div className="hidden border-b border-slate-200 bg-slate-50 px-4 py-3 text-[11px] font-semibold uppercase tracking-wide text-slate-500 lg:grid lg:grid-cols-[minmax(15rem,18rem)_minmax(0,1fr)_auto] lg:gap-4">
        <span>Guru · Jawatan Koko · {t.statusAktif}</span>
        <span>{t.unitDiselia}</span>
        <span className="w-[9.5rem] text-right">Tindakan</span>
      </div>
      {kunci && paparan.length === 0 && (
        <p className="px-4 py-6 text-center text-sm text-slate-400">Tiada guru sepadan dengan &ldquo;{cari}&rdquo;.</p>
      )}
      <ul className="divide-y divide-slate-100 text-sm">
          {paparan.map((g) => (
            <li key={g.id} className="grid gap-3 px-4 py-4 transition-colors hover:bg-slate-50/70 lg:grid-cols-[minmax(15rem,18rem)_minmax(0,1fr)_auto] lg:gap-4">
              <div className="min-w-0 space-y-2.5">
                <div className="flex items-center gap-2.5">
                  <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-bold ${avatarColor(g.id)}`}>
                    {initials(g.nama)}
                  </div>
                  <div className="min-w-0">
                    <p className="truncate font-semibold text-slate-800" title={g.nama}>{g.nama}</p>
                    <p className="truncate text-xs text-slate-400">{g.email}</p>
                  </div>
                </div>
                {g.penasihatKelab.some((u) => u.peranan === "Pemantau" && u.namaUnit) && (
                  <p className="rounded-lg bg-violet-50 px-2.5 py-1.5 text-xs text-violet-800 ring-1 ring-violet-200">
                    <span className="font-semibold">👁 Memantau:</span>{" "}
                    {g.penasihatKelab.filter((u) => u.peranan === "Pemantau" && u.namaUnit).map((u) => u.namaUnit).join(", ")}
                  </p>
                )}
                {g.jawatanKoko === "GuruPemantau" && !g.penasihatKelab.some((u) => u.peranan === "Pemantau" && u.namaUnit) && (
                  <p className="rounded-lg bg-amber-50 px-2.5 py-1.5 text-xs font-semibold text-amber-700 ring-1 ring-amber-200">
                    ⚠ Guru Pemantau tanpa unit pantauan — tambah di bahagian &ldquo;Unit dipantau&rdquo;.
                  </p>
                )}
                <div className="flex items-center gap-3">
                  <select value={g.jawatanKoko} onChange={(e) => upd(g.id, "jawatanKoko", e.target.value)} className={`${sel} min-w-0 flex-1`}>
                    {JAWATAN.map((j) => <option key={j.v} value={j.v}>{j.l}</option>)}
                  </select>
                  <label className="inline-flex shrink-0 cursor-pointer select-none items-center gap-2">
                    <span className="relative inline-flex h-5 w-9 shrink-0 items-center rounded-full bg-slate-300 transition-colors has-[:checked]:bg-emerald-500">
                      <input type="checkbox" checked={g.statusAktif} onChange={(e) => upd(g.id, "statusAktif", e.target.checked)} className="peer sr-only" />
                      <span className="ml-0.5 h-4 w-4 rounded-full bg-white shadow-sm transition-transform peer-checked:translate-x-4" />
                    </span>
                    <span className="whitespace-nowrap text-xs font-medium text-slate-600">{g.statusAktif ? t.statusAktif : "Tidak Aktif"}</span>
                  </label>
                </div>
              </div>
              <div className="min-w-0">
                <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-wide text-slate-500 lg:hidden">{t.unitDiselia}</p>
                {(() => {
                  const baris = (u: Penugasan, i: number, pantau: boolean) => (
                    <div key={i} className={`flex flex-wrap items-center gap-1.5 rounded-lg border p-1.5 ${pantau ? "border-violet-200 bg-violet-50/60" : "border-slate-200 bg-slate-50/60"}`}>
                      <select value={u.jenisKoko} onChange={(e) => updUnitJenis(g.id, i, e.target.value)} className={`${sel} w-28 shrink-0 text-xs`}>
                        {JENIS.filter((j) => !pantau || j.v !== "Perkhidmatan").map((j) => <option key={j.v} value={j.v}>{j.l}</option>)}
                      </select>
                      <select value={u.namaUnit} onChange={(e) => updUnit(g.id, i, "namaUnit", e.target.value)} className={`${sel} min-w-[10rem] flex-1 text-xs`}>
                        {!u.namaUnit && <option value="">{t.unitNamePlaceholder}</option>}
                        {pilihanUnit(u.jenisKoko, u.namaUnit).map((n) => <option key={n} value={n}>{n}</option>)}
                      </select>
                      {pantau ? (
                        <span className="w-28 shrink-0 rounded-lg bg-violet-100 px-2 py-1.5 text-center text-xs font-semibold text-violet-700">👁 Pemantau</span>
                      ) : (
                        <select value={u.peranan} onChange={(e) => updUnit(g.id, i, "peranan", e.target.value)} className={`${sel} w-28 shrink-0 text-xs`}>
                          {PERANAN.filter((p) => p.v !== "Pemantau").map((p) => <option key={p.v} value={p.v}>{p.l}</option>)}
                        </select>
                      )}
                      <button onClick={() => buangUnit(g.id, i)} title="Buang unit ini"
                        className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white text-slate-400 ring-1 ring-slate-200 transition hover:bg-red-500 hover:text-white hover:ring-red-500">
                        <IconClose />
                      </button>
                    </div>
                  );
                  const indeks = g.penasihatKelab.map((u, i) => ({ u, i }));
                  const diselia = indeks.filter((x) => x.u.peranan !== "Pemantau");
                  const dipantau = indeks.filter((x) => x.u.peranan === "Pemantau");
                  const tunjukPantau = dipantau.length > 0 || g.jawatanKoko === "GuruPemantau";
                  return (
                    <>
                      {diselia.length === 0 && !tunjukPantau && (
                        <p className="mb-2 rounded-lg bg-slate-50 px-2.5 py-2 text-xs text-slate-400">{t.noUnitAssigned}</p>
                      )}
                      {diselia.length > 0 && <div className="space-y-1.5">{diselia.map((x) => baris(x.u, x.i, false))}</div>}
                      <div className="mt-2 flex flex-wrap gap-2">
                        <button onClick={() => tambahUnit(g.id)}
                          className="inline-flex items-center gap-1 rounded-lg border border-dashed border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-500 transition hover:border-brand hover:bg-brand-light hover:text-brand-dark">
                          <IconPlus />{t.addUnit}
                        </button>
                        {!tunjukPantau && (
                          <button onClick={() => tambahUnit(g.id, "Pemantau")}
                            className="inline-flex items-center gap-1 rounded-lg border border-dashed border-violet-300 px-3 py-1.5 text-xs font-semibold text-violet-600 transition hover:bg-violet-50">
                            <IconPlus />Tambah pantauan
                          </button>
                        )}
                      </div>
                      {tunjukPantau && (
                        <div className="mt-3 rounded-xl border border-violet-200 p-2">
                          <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-wide text-violet-700">👁 Unit dipantau (lihat sahaja)</p>
                          {dipantau.length === 0 && <p className="mb-1.5 text-xs text-slate-400">Belum ada unit pantauan.</p>}
                          <div className="space-y-1.5">{dipantau.map((x) => baris(x.u, x.i, true))}</div>
                          <button onClick={() => tambahUnit(g.id, "Pemantau")}
                            className="mt-2 inline-flex items-center gap-1 rounded-lg border border-dashed border-violet-300 px-3 py-1.5 text-xs font-semibold text-violet-600 transition hover:bg-violet-50">
                            <IconPlus />Tambah pantauan
                          </button>
                        </div>
                      )}
                    </>
                  );
                })()}
              </div>
              <div>
                <div className="flex items-center gap-1.5 lg:justify-end">
                  <IconBtn onClick={() => simpan(g)} disabled={savingIds.has(g.id)} title={t.save} tone="brand">
                    {savingIds.has(g.id) ? <IconSpinner /> : savedIds.has(g.id) ? <IconCheck /> : <IconSave />}
                  </IconBtn>
                  <IconBtn onClick={() => setEdit({ id: g.id, nama: g.nama, email: g.email ?? "", kataLaluan: "" })} title="Kemaskini nama, email & kata laluan" tone="slate">
                    <IconPencil />
                  </IconBtn>
                  <IconBtn onClick={() => resetKataLaluan(g)} disabled={resettingId === g.id} title="Reset & jana kata laluan baru" tone="amber">
                    <IconKey />
                  </IconBtn>
                  <IconBtn onClick={() => padam(g)} disabled={deletingId === g.id} title={t.deleteBtn} tone="red">
                    <IconTrash />
                  </IconBtn>
                </div>
              </div>
            </li>
          ))}
      </ul>
      {hasilReset && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4" onClick={() => setHasilReset(null)}>
          <div onClick={(e) => e.stopPropagation()} className="w-full max-w-sm space-y-4 rounded-2xl bg-white p-5 shadow-xl">
            <div>
              <p className="text-base font-semibold text-slate-800">Kata laluan baru</p>
              <p className="text-xs text-slate-500">{hasilReset.nama}</p>
            </div>
            <dl className="space-y-2 rounded-lg bg-slate-50 p-3 text-sm">
              <div><dt className="text-xs text-slate-500">ID log masuk</dt><dd className="break-all font-medium text-slate-800">{hasilReset.username}</dd></div>
              <div><dt className="text-xs text-slate-500">Kata laluan</dt><dd className="font-mono text-lg font-bold tracking-wider text-slate-900">{hasilReset.kataLaluan}</dd></div>
            </dl>
            <p className="text-xs text-slate-500">Serahkan kepada guru. Kata laluan ini hanya dipaparkan sekali; guru akan diminta menukarnya semasa log masuk.</p>
            <div className="flex justify-end gap-2">
              <button onClick={() => navigator.clipboard?.writeText(hasilReset.kataLaluan)} className="rounded-lg px-4 py-2 text-sm font-medium text-slate-600 ring-1 ring-slate-300 hover:bg-slate-100">Salin</button>
              <button onClick={() => setHasilReset(null)} className="rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-white hover:bg-brand-hover">Tutup</button>
            </div>
          </div>
        </div>
      )}
      {edit && (
        <EditAkaunModal edit={edit} setEdit={setEdit}
          onSaved={(e) => setRows((r) => r.map((g) => (g.id === e.id ? { ...g, nama: e.nama.trim(), email: e.email.trim().toLowerCase() } : g)))} />
      )}
    </div>
  );
}
