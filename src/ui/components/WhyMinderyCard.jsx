function WhyMinderyCard({ tag, title, description }) {
  return (
    <div className="grow rounded-2xl border border-stone-200 px-3 pt-4 pb-6 lg:basis-40">
      {tag && (
        <span className="inline-block rounded-full bg-green-100 px-2 py-1 text-xs text-green-700">
          {tag}
        </span>
      )}
      <h3 className="font-medium">{title}</h3>
      <p className="mt-3 text-sm text-stone-600">{description}</p>
    </div>
  );
}

export default WhyMinderyCard;
