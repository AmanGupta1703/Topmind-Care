import { faqs } from '../../utils';
import { FAQCard } from '../';

function FAQ() {
  return (
    <section className="px-3">
      <div className="mx-auto max-w-7xl">
        <h2 className="text-3xl font-semibold capitalize">
          Frequently asked questions
        </h2>

        <article className="mx-auto mt-4 max-w-2xl divide-y divide-stone-200 rounded-xl border border-stone-300">
          {faqs.map((item) => (
            <FAQCard key={item.question} {...item} />
          ))}
        </article>
      </div>
    </section>
  );
}

export default FAQ;
