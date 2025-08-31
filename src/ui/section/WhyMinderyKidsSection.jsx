import { whyMinderyKids } from '../../utils';
import { WhyMinderyCard } from '../';

function WhyMinderyKidsSection() {
  return (
    <section className="px-3 py-10 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <h2 className="text-3xl font-medium lg:text-4xl">Why Mindery Kids?</h2>
        <p className="mt-3 mb-4 text-sm text-stone-600 lg:mt-4 lg:mb-5 lg:w-1/2 lg:text-base">
          Children learn best through play and stories. Our sessions blend
          gentle breathing, guided imagery, and music to make mindfulness
          enjoyable and effective.
        </p>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {whyMinderyKids.map((item) => (
            <WhyMinderyCard key={item.title} {...item} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default WhyMinderyKidsSection;
