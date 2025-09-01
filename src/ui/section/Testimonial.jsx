import { testimonials } from '../../utils';
import { TestimonialCard } from '../';

function Testimonial() {
  return (
    <section className="px-3 py-10">
      <div className="mx-auto max-w-7xl">
        <h2 className="text-3xl font-semibold capitalize">What Families Say</h2>

        <article className="mt-4 grid grid-cols-[auto] gap-3 sm:grid-cols-2 md:grid-cols-3 lg:gap-5">
          {testimonials.map((item) => (
            <TestimonialCard key={item.author} {...item} />
          ))}
        </article>
      </div>
    </section>
  );
}

export default Testimonial;
