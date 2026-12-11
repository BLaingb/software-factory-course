import type { ElementType } from "react";
import { NotebookPen } from "lucide-react";
import { Button } from "~/components/ui/button";
import { Textarea } from "~/components/ui/textarea";
import { formatRelativeTime } from "~/lib/utils";

/** The Student's Note on the Lesson, as the Lesson page's loader provides it. */
export type LessonNoteData = {
  body: string;
  updatedAt: string;
};

export type LessonNoteProps = {
  /**
   * The form element the route submits with. The route owns the data flow —
   * a `fetcher.Form` in the app, a plain `"form"` in tests — and the section
   * owns what the form looks like and says.
   */
  Form: ElementType;
  note: LessonNoteData | null;
  saving?: boolean;
  error?: string;
};

/**
 * The Notes section of a Lesson page: the Student's private notebook for this
 * lesson. Sits at the bottom of the lesson content, styled to read as part of
 * the page rather than a card dropped on top of it.
 */
export function LessonNote({
  Form,
  note,
  saving = false,
  error,
}: LessonNoteProps) {
  return (
    <section
      aria-label="Your notes"
      className="mb-8 overflow-hidden rounded-xl border bg-muted/40"
    >
      <div className="flex items-center gap-2 border-b px-4 py-3">
        <NotebookPen className="size-4 text-muted-foreground" />
        <h2 className="text-sm font-semibold">Your notes</h2>
        <span className="ml-auto text-xs text-muted-foreground">
          Only you can read this
        </span>
      </div>

      <Form method="post" className="p-4">
        <input type="hidden" name="intent" value="save-note" />
        <Textarea
          name="body"
          rows={5}
          defaultValue={note?.body ?? ""}
          placeholder="Jot down what you want to remember from this lesson..."
          className="resize-y bg-background"
        />
        <div className="mt-3 flex items-center gap-3">
          <Button type="submit" size="sm" disabled={saving}>
            {saving ? "Saving..." : "Save note"}
          </Button>
          {error ? (
            <span className="text-sm text-red-600">{error}</span>
          ) : (
            note && (
              <span
                suppressHydrationWarning
                className="text-xs text-muted-foreground"
              >
                Last edited {formatRelativeTime(note.updatedAt)}
              </span>
            )
          )}
        </div>
      </Form>
    </section>
  );
}
