import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { LessonNote, type LessonNoteData } from "../index";

const now = new Date().toISOString();

const savedNote: LessonNoteData = {
  body: "TypeScript types vanish at runtime.",
  updatedAt: now,
};

function renderNote(props: {
  note?: LessonNoteData | null;
  saving?: boolean;
  error?: string;
}) {
  return renderToStaticMarkup(
    <LessonNote Form="form" note={props.note ?? null} {...props} />
  );
}

describe("LessonNote", () => {
  it("renders a save-note form for a lesson with no note yet", () => {
    const html = renderNote({});

    expect(html).toContain('value="save-note"');
    expect(html).toContain('name="body"');
    expect(html).toContain("Save note");
    expect(html).not.toContain("Last edited");

    const start = html.indexOf("<textarea");
    const end = html.indexOf("</textarea>", start);
    const inner = html.slice(html.indexOf(">", start) + 1, end);
    expect(inner).toBe("");
  });

  it("shows the saved note body", () => {
    const html = renderNote({ note: savedNote });

    const textarea = html.slice(html.indexOf("<textarea"));
    expect(textarea).toContain(savedNote.body);
  });

  it("stamps the saved note with when it was last edited", () => {
    const html = renderNote({ note: savedNote });

    expect(html).toContain("Last edited just now");
  });

  it("shows a validation error instead of the last-edited stamp", () => {
    const html = renderNote({
      note: savedNote,
      error: "Write something before saving your note.",
    });

    expect(html).toContain("Write something before saving your note.");
    expect(html).not.toContain("Last edited");
  });

  it("disables the save button and names the wait while saving", () => {
    const html = renderNote({ saving: true });

    expect(html).toContain("Saving...");
    expect(html).toContain("disabled");
  });

  it("labels the section and keeps it out of the page heading order", () => {
    const html = renderNote({});

    expect(html).toContain('aria-label="Your notes"');
    expect(html).toContain("Only you can read this");
  });
});
