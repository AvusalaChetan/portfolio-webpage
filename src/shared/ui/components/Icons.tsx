export const Terminal = () => {
  return (
    <div className="flex size-10 shrink-0 flex-col overflow-hidden rounded-sm border border-(--border) bg-(--card)">
      <div className="flex h-2.5 items-center gap-1 border-b border-(--border) bg-(--accent-soft) px-1.5">
        <span className="size-1 rounded-full bg-(--muted)" />
        <span className="size-1 rounded-full bg-(--muted)" />
        <span className="size-1 rounded-full bg-(--muted)" />
      </div>
      <div className="flex flex-1 items-center justify-center font-mono text-xs font-bold text-(--text)">
        &gt;_
      </div>
    </div>
  );
};
