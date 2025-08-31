import { features } from '../../utils';
import { WhyMinderyCard } from '../';

function Feature() {
  return (
    <section className="px-3 py-20">
      <div className="mx-auto max-w-7xl">
        <h2 className="text-2xl font-medium lg:text-3xl">
          Build for Kids, Loved by Parents
        </h2>

        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
          {features.map((item) => (
            <WhyMinderyCard key={item.title} {...item} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Feature;
