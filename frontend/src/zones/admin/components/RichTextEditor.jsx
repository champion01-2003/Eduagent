
import { useRef } from "react";
import {
  Bold,
  Italic,
  List,
  ListOrdered,
  Heading2,
  Link,
} from "lucide-react";

export default function RichTextEditor({
  value = "",
  onChange,
  placeholder = "Write your content here...",
  minHeight = "220px",
}) {
  const editorRef = useRef(null);

  const applyCommand = (command, argument = null) => {
    editorRef.current?.focus();
    document.execCommand(command, false, argument);
    onChange?.(editorRef.current?.innerHTML || "");
  };

  const addLink = () => {
    const url = window.prompt("Enter the link URL:");

    if (url) {
      applyCommand("createLink", url);
    }
  };

  return (
    <div className="overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)] focus-within:border-[var(--brass)]">
      <div className="flex flex-wrap items-center gap-1 border-b border-[var(--border)] bg-[var(--surface-soft)] p-2">
        {[
          { label: "Bold", icon: Bold, action: () => applyCommand("bold") },
          { label: "Italic", icon: Italic, action: () => applyCommand("italic") },
          {
            label: "Heading",
            icon: Heading2,
            action: () => applyCommand("formatBlock", "h2"),
          },
          {
            label: "Bulleted list",
            icon: List,
            action: () => applyCommand("insertUnorderedList"),
          },
          {
            label: "Numbered list",
            icon: ListOrdered,
            action: () => applyCommand("insertOrderedList"),
          },
          { label: "Insert link", icon: Link, action: addLink },
        ].map((tool) => {
          const Icon = tool.icon;

          return (
            <button
              key={tool.label}
              type="button"
              title={tool.label}
              aria-label={tool.label}
              onMouseDown={(event) => event.preventDefault()}
              onClick={tool.action}
              className="rounded-lg p-2 text-[var(--muted)] transition hover:bg-[var(--surface)] hover:text-[var(--text)]"
            >
              <Icon size={17} />
            </button>
          );
        })}
      </div>

      <div
        ref={editorRef}
        contentEditable
        suppressContentEditableWarning
        role="textbox"
        aria-multiline="true"
        data-placeholder={placeholder}
        onInput={(event) => onChange?.(event.currentTarget.innerHTML)}
        dangerouslySetInnerHTML={{ __html: value }}
        style={{ minHeight }}
        className="rich-editor p-4 text-sm leading-7 text-[var(--text)] outline-none"
      />
    </div>
  );
}
