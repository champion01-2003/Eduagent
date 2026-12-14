
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import toast from "react-hot-toast";
import ResourceForm from "../components/ResourceForm";
import { saveResource } from "../api/adminContentApi";

export default function ResourceUploadPage() {
  const navigate = useNavigate();

  const handleSave = async (data) => {
    try {
      await saveResource(data);
      toast.success("Demo resource added successfully");
      navigate("/admin/content/resources");
    } catch {
      toast.error("Unable to save resource");
    }
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <button onClick={() => navigate("/admin/content/resources")} className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--muted)]">
        <ArrowLeft size={17} /> Back to resources
      </button>

      <div>
        <p className="text-xs font-bold uppercase tracking-widest text-[var(--brass)]">Administration / Content</p>
        <h1 className="mt-2 text-3xl font-bold text-[var(--text)]">Upload Resource</h1>
        <p className="mt-2 text-sm text-[var(--muted)]">Add a document, presentation, image, or external learning link.</p>
      </div>

      <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-7">
        <ResourceForm onSave={handleSave} onCancel={() => navigate("/admin/content/resources")} />
      </section>
    </div>
  );
}
