type AdminHeaderProps = {
  characterCount: number;
  actions?: React.ReactNode;
};

export function AdminHeader({ actions, characterCount }: AdminHeaderProps) {
  return (
    <header className="flex flex-col gap-4 border-b border-zinc-200 pb-6 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <p className="text-sm font-medium uppercase tracking-wide text-teal-700">
          Admin
        </p>
        <h1 className="text-3xl font-semibold tracking-normal text-zinc-950">
          Characters
        </h1>
      </div>
      <p className="text-sm text-zinc-600">
        {characterCount} character{characterCount === 1 ? "" : "s"}
      </p>
      {actions}
    </header>
  );
}
