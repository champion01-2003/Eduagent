
import { useEffect, useMemo, useState } from "react";
import { FileText, Plus, Trash2, ExternalLink } from "lucide-react";
import toast from "react-hot-toast";
import { getResources, saveResource, removeResource } from "../api/adminContentApi";
import ResourceForm from "../components/ResourceForm";
import ConfirmDialog from "../../../components/ConfirmDialog";

export default function ResourceManagementPage() {
  const [resources, setResources] = useState([]);
  const [search, setSearch] = useState("");
  const [formOpen, setFormOpen] = useState(false);
  const [deleting, setDeleting] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getResources()
      .then(setResources)
      .catch(() => toast.error("Unable to load resources"))
      .finally(() => setLoading(false));
  }, []);

  const filtered = useMemo(
    () => resources.filter((item) =>
      item.title.toLowerCase().includes(search.toLowerCase())
    ),
    [resources, search]
  );

  const save = async (data) => {
    try {
      const created = await saveResource(data);
      setResources((old) => [created, ...old]);
      setFormOpen(false);
      toast.success("Resource added");
    } catch {
      toast.error("Unable to add resource");
    }
  };

  const remove = async () => {
    try {
      await removeResource(deleting.id);
      setResources((old) => old.filter((item) => item.id !== deleting.id));
      toast.success("Resource deleted");
    } catch {
      toast.error("Unable to delete resource");
    } finally {
      setDeleting(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-[var(--brass)]">Administration / Content</p>
          <h1 className="mt-2 text-3xl font-bold text-[var(--text)]">Learning Resources</h1>
          <p className="mt-2 text-sm text-[var(--muted)]">Manage downloadable materials and external learning links.</p>
        </div>
        <button onClick={() => setFormOpen(true)} className="inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--ink)] px-5 py-3 text-sm font-semibold text-white">
          <Plus size={17} /> Add Resource
        </button>
      </div>

      <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search resources..." className="mb-5 w-full rounded-xl border border-[var(--border)] bg-[var(--surface-soft)] px-4 py-3 text-sm text-[var(--text)]" />

        {loading ? (
          <p className="py-10 text-center text-sm text-[var(--muted)]">Loading resources...</p>
        ) : (
          <div className="grid gap-3 md:grid-cols-2">
            {filtered.map((resource) => (
              <article key={resource.id} className="flex min-w-0 items-center gap-4 rounded-xl border border-[var(--border)] p-4">
                <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[var(--surface-soft)] text-[var(--brass)]">
                  <FileText size={20} />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="truncate text-sm font-bold text-[var(--text)]">{resource.title}</h3>
                  <p className="mt-1 text-xs text-[var(--muted)]">{resource.type} · {resource.category} · {resource.size}</p>
                  <span className="mt-2 inline-block rounded-full bg-[var(--surface-soft)] px-2.5 py-1 text-[10px] font-semibold capitalize text-[var(--muted)]">{resource.status}</span>
                </div>
                {resource.type === "Link" && resource.url && (
                  <a href={resource.url} target="_blank" rel="noreferrer" className="rounded-lg p-2 text-[var(--muted)]"><ExternalLink size={16} /></a>
                )}
                <button onClick={() => setDeleting(resource)} className="rounded-lg p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10">
                  <Trash2 size={16} />
                </button>
              </article>
            ))}
            {!filtered.length && <p className="col-span-full py-10 text-center text-sm text-[var(--muted)]">No resources found.</p>}
          </div>
        )}
      </div>

      {formOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/50 p-4">
          <div className="my-auto w-full max-w-xl rounded-2xl bg-[var(--surface)] p-6 shadow-2xl">
            <h2 className="mb-5 text-xl font-bold text-[var(--text)]">Add Learning Resource</h2>
            <ResourceForm onSave={save} onCancel={() => setFormOpen(false)} />
          </div>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleting)}
        title="Delete resource?"
        message={`Remove "${deleting?.title || ""}" from the demo resource list?`}
        confirmText="Delete"
        onCancel={() => setDeleting(null)}
        onConfirm={remove}
      />
    </div>
  );
}
