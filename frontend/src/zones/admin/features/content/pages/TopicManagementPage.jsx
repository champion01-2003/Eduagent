
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Plus, Trash2 } from "lucide-react";
import toast from "react-hot-toast";
import { getCourseById, saveCourse } from "../api/adminContentApi";
import LessonEditor from "../components/LessonEditor";

export default function TopicManagementPage() {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const [course, setCourse] = useState(null);
  const [topicTitle, setTopicTitle] = useState("");
  const [selectedTopic, setSelectedTopic] = useState(null);
  const [lessonOpen, setLessonOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getCourseById(courseId)
      .then(setCourse)
      .finally(() => setLoading(false));
  }, [courseId]);

  const persist = async (topics) => {
    try {
      const updated = await saveCourse({ ...course, topics, id: courseId });
      setCourse(updated);
      return true;
    } catch {
      toast.error("Unable to update course structure");
      return false;
    }
  };

  const addTopic = async () => {
    if (!topicTitle.trim()) return toast.error("Enter a topic name");

    const topics = [
      ...(course.topics || []),
      { id: `TOP${Date.now()}`, title: topicTitle.trim(), lessons: [] },
    ];

    if (await persist(topics)) {
      setTopicTitle("");
      toast.success("Topic added");
    }
  };

  const removeTopic = async (topicId) => {
    const topics = course.topics.filter((topic) => topic.id !== topicId);
    if (await persist(topics)) toast.success("Topic removed");
  };

  const addLesson = async (lesson) => {
    const topics = course.topics.map((topic) =>
      topic.id === selectedTopic.id
        ? { ...topic, lessons: [...(topic.lessons || []), lesson.title] }
        : topic
    );

    if (await persist(topics)) {
      setLessonOpen(false);
      setSelectedTopic(null);
      toast.success("Lesson added");
    }
  };

  if (loading) return <p className="p-8 text-[var(--muted)]">Loading topics...</p>;
  if (!course) return <p className="p-8 text-[var(--muted)]">Course not found.</p>;

  return (
    <div className="space-y-6">
      <button onClick={() => navigate(`/admin/content/courses/${courseId}/edit`)} className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--muted)]">
        <ArrowLeft size={17} /> Back to course editor
      </button>

      <div>
        <p className="text-xs font-bold uppercase tracking-widest text-[var(--brass)]">Course Structure</p>
        <h1 className="mt-2 text-3xl font-bold text-[var(--text)]">Topics & Lessons</h1>
        <p className="mt-2 text-sm text-[var(--muted)]">{course.title}</p>
      </div>

      <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
        <h2 className="font-bold text-[var(--text)]">Add a topic</h2>
        <div className="mt-4 flex flex-col gap-3 sm:flex-row">
          <input value={topicTitle} onChange={(e) => setTopicTitle(e.target.value)} placeholder="Enter topic title" className="min-w-0 flex-1 rounded-xl border border-[var(--border)] bg-[var(--surface-soft)] px-4 py-3 text-sm text-[var(--text)]" />
          <button onClick={addTopic} className="inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--ink)] px-5 py-3 text-sm font-semibold text-white">
            <Plus size={16} /> Add Topic
          </button>
        </div>
      </section>

      <div className="space-y-4">
        {(course.topics || []).map((topic, index) => (
          <section key={topic.id} className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs text-[var(--muted)]">Topic {index + 1}</p>
                <h3 className="mt-1 font-bold text-[var(--text)]">{topic.title}</h3>
              </div>
              <div className="flex gap-2">
                <button onClick={() => { setSelectedTopic(topic); setLessonOpen(true); }} className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] px-3 py-2 text-xs font-semibold text-[var(--text)]">
                  <Plus size={14} /> Add Lesson
                </button>
                <button onClick={() => removeTopic(topic.id)} className="rounded-xl p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10">
                  <Trash2 size={16} />
                </button>
              </div>
            </div>

            <div className="mt-4 space-y-2">
              {(topic.lessons || []).map((lesson, lessonIndex) => (
                <div key={`${topic.id}-${lessonIndex}`} className="rounded-lg bg-[var(--surface-soft)] px-4 py-3 text-sm text-[var(--muted)]">
                  Lesson {lessonIndex + 1}: {typeof lesson === "string" ? lesson : lesson.title}
                </div>
              ))}
              {!topic.lessons?.length && <p className="text-xs text-[var(--muted)]">No lessons in this topic yet.</p>}
            </div>
          </section>
        ))}

        {!course.topics?.length && (
          <div className="rounded-2xl border border-dashed border-[var(--border)] p-10 text-center text-sm text-[var(--muted)]">
            No topics added. Create your first topic above.
          </div>
        )}
      </div>

      {lessonOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/50 p-4">
          <div className="my-auto w-full max-w-2xl">
            <LessonEditor
              onSave={addLesson}
              onCancel={() => { setLessonOpen(false); setSelectedTopic(null); }}
            />
          </div>
        </div>
      )}
    </div>
  );
}
