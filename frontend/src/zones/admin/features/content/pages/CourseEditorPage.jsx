
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, BookOpen, Users } from "lucide-react";
import toast from "react-hot-toast";
import { getCourseById, saveCourse } from "../api/adminContentApi";
import CourseForm from "../components/CourseForm";
import TopicTree from "../components/TopicTree";

export default function CourseEditorPage() {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getCourseById(courseId)
      .then(setCourse)
      .finally(() => setLoading(false));
  }, [courseId]);

  const handleSave = async (data) => {
    try {
      const updated = await saveCourse({ ...course, ...data, id: courseId });
      setCourse(updated);
      toast.success("Course details saved");
    } catch {
      toast.error("Unable to save course");
    }
  };

  if (loading) return <p className="p-8 text-[var(--muted)]">Loading course...</p>;
  if (!course) return <p className="p-8 text-[var(--muted)]">Course not found.</p>;

  return (
    <div className="space-y-6">
      <button onClick={() => navigate("/admin/content/courses")} className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--muted)]">
        <ArrowLeft size={17} /> Back to courses
      </button>

      <div>
        <p className="text-xs font-bold uppercase tracking-widest text-[var(--brass)]">Content / Course Editor</p>
        <h1 className="mt-2 text-3xl font-bold text-[var(--text)]">{course.title}</h1>
        <p className="mt-2 text-sm text-[var(--muted)]">Edit course information and review its learning structure.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
          <BookOpen className="mb-3 text-[var(--brass)]" />
          <p className="text-sm text-[var(--muted)]">Lessons</p>
          <p className="mt-1 text-2xl font-bold text-[var(--text)]">{course.lessons}</p>
        </div>
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
          <Users className="mb-3 text-[var(--brass)]" />
          <p className="text-sm text-[var(--muted)]">Enrolled students</p>
          <p className="mt-1 text-2xl font-bold text-[var(--text)]">{course.students}</p>
        </div>
      </div>

      <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6">
        <h2 className="mb-5 text-lg font-bold text-[var(--text)]">Course Information</h2>
        <CourseForm course={course} onSave={handleSave} onCancel={() => navigate("/admin/content/courses")} />
      </section>

      <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6">
        <h2 className="mb-2 text-lg font-bold text-[var(--text)]">Course Structure</h2>
        <p className="mb-5 text-sm text-[var(--muted)]">Topics and lessons currently included in this course.</p>
        <TopicTree
          topics={course.topics || []}
          onAdd={() => navigate(`/admin/content/courses/${courseId}/topics`)}
          onRemove={() => toast("Manage topic removal from the Topics page.")}
        />
      </section>
    </div>
  );
}
