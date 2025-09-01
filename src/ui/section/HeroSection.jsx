import { Button } from '../';
import { benefits, exercises } from '../../utils';

function HeroSection() {
  return (
    <section className="px-3 py-8 lg:py-12">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 lg:flex-row lg:items-center lg:gap-8 xl:gap-12">
        {/* Text */}
        <div className="order-2 lg:order-1 lg:basis-1/2">
          <span className="inline-block rounded-full bg-indigo-100 px-2 py-1 text-xs font-bold tracking-wide text-indigo-700">
            🌈 Calm minds, happy Hearts
          </span>
          <h1 className="mt-0.5 text-3xl font-bold text-stone-800 xl:text-6xl">
            Mindfulness & Meditation for Kids (4 - 14)
          </h1>
          <p className="mt-2 mb-1 text-stone-500 lg:mt-4">
            Fun, story-based meditations that build focus, kindness, and
            confidence. Safe, ad-free, and crafted with child-development
            experts.
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-3 md:gap-5 lg:mt-6">
            <Button type="primary">Start free trial</Button>
            <Button type="secondary">Explore programs</Button>
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-4 lg:mt-5">
            {benefits.map((item) => (
              <div
                key={item.id}
                className="flex grow items-center space-x-2 rounded-xl bg-white px-2 py-3 shadow-lg">
                <span>{item.emoji}</span>

                <span className="flex flex-col">
                  <span className="text-[10px] font-medium">{item.part1}</span>
                  <span className="text-base font-bold">{item.part2}</span>
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Image */}
        <div className="relative order-1 lg:order-2 lg:basis-1/2 lg:self-stretch">
          <div className="h-72 w-full bg-gray-200 lg:h-full"></div>

          <div className="absolute top-1/2 -left-2 -translate-y-1/2 -rotate-4 rounded-lg bg-white px-4 py-3 shadow-2xl lg:-translate-y-0 lg:py-5">
            <h4 className="text-base font-bold lg:mb-2 lg:text-lg">
              Today's Journey
            </h4>
            <ul className="list-disc pl-12">
              {exercises.map((item) => (
                <li
                  key={item.title}
                  className="text-sm text-stone-500 lg:text-base">
                  {item.emoji} {item.title} {item.duration}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
