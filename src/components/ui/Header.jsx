export default function Header({ title, subtitle, tag }) {
  return (
    <header className="space-y-1">
      <h2 className="text-xl font-semibold">{title}</h2>

      {/* subtitle is shown only if provided */}
      {/* {subtitle ? <p className="text-sm text-gray-600">{subtitle}</p> : null} */}
      {subtitle && <p className="text-sm text-gray-600">{subtitle}</p>}

      {/* display tag as a pill if provided */}
      {tag && <span className="rounded-full bg-blue-200 text-blue-800 text-sm font-medium px-4 py-1.5">{tag}</span>}
    </header>
  );
}

/* 
{tag && (
<span className="rounded-full bg-blue-100 text-blue-800 text-xs font-medium px-2 py-0.5">
    {tag}
</span>
*/
