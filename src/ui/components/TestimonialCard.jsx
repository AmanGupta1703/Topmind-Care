export default function TestimonialCard({ rating, text, author, role }) {
  return (
    <div className="space-y-2 rounded-xl bg-stone-50 px-3 py-3.5 shadow-md">
      <span className="inline-block">
        {Array.from({ length: rating })
          .map(() => '⭐')
          .join('')}
      </span>
      <p className="text-sm text-stone-700">{text}</p>
      <span className="text-xs font-medium text-stone-800">
        -- {author}, {role}
      </span>
    </div>
  );
}
