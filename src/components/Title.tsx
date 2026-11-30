/** Big uppercase title with the last word set in italic accent, comic-cover style. */
export function SplitTitle({ text, as: Tag = "h1" }: { text: string; as?: "h1" | "h2" }) {
  const words = text.split(" ");
  const last = words.pop();
  return (
    <Tag className="display">
      {words.join(" ")} {words.length ? <br /> : null}
      <em>{last}</em>
    </Tag>
  );
}
