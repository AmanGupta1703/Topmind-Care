export default function FAQCard({ question, answer }) {
  return (
    <div>
      <div className="border-b border-stone-300 p-3">
        <h3 className="font-medium">{question}</h3>
      </div>
      <div className="p-3">
        <p className="text-sm text-stone-600">{answer}</p>
      </div>
    </div>
  );
}
