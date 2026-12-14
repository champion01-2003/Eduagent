
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import toast from "react-hot-toast";
import { getQuestionById, saveQuestion } from "../api/adminAssessmentApi";
import QuestionForm from "../components/QuestionForm";

export default function QuestionEditorPage() {
  const { questionId } = useParams();
  const navigate = useNavigate();
  const isEditing = Boolean(questionId && questionId !== "new");

  const [question, setQuestion] = useState(null);
  const [loading, setLoading] = useState(isEditing);

  useEffect(() => {
    if (!isEditing) return;

    getQuestionById(questionId)
      .then(setQuestion)
      .finally(() => setLoading(false));
  }, [isEditing, questionId]);

  const handleSave = async (data) => {
    try {
      await saveQuestion(isEditing ? { ...data, id: questionId } : data);
      toast.success(isEditing ? "Question updated" : "Question created");
      navigate("/admin/assessments/questions");
    } catch {
      toast.error("Unable to save question");
    }
  };

  if (loading) return <p className="p-8 text-[var(--muted)]">Loading question...</p>;

  if (isEditing && !question) {
    return <p className="p-8 text-[var(--muted)]">Question not found.</p>;
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <button onClick={() => navigate("/admin/assessments/questions")} className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--muted)]">
        <ArrowLeft size={17} /> Back to question bank
      </button>

      <div>
        <p className="text-xs font-bold uppercase tracking-widest text-[var(--brass)]">Assessment / Question Editor</p>
        <h1 className="mt-2 text-3xl font-bold text-[var(--text)]">{isEditing ? "Edit Question" : "Create Question"}</h1>
        <p className="mt-2 text-sm text-[var(--muted)]">Configure the question, answer options and evaluation details.</p>
      </div>

      <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-7">
        <QuestionForm
          question={question}
          onSave={handleSave}
          onCancel={() => navigate("/admin/assessments/questions")}
        />
      </section>
    </div>
  );
}
