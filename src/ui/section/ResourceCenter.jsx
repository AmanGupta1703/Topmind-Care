import { Button } from '../';

function ResourceCenter() {
  return (
    <section className="px-3 py-10">
      <div className="mx-auto max-w-4xl rounded-xl border border-stone-200/50 bg-gradient-to-b from-indigo-50 to-stone-50 p-5 shadow-2xl lg:p-6">
        <h2 className="mb-1 text-xl font-semibold lg:text-3xl">
          Parent & Teacher Hub
        </h2>
        <p className="text-sm text-stone-600">
          Practical guides, printable routines, and progress insights so you can
          suppor mindfulness at home and school.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-3 lg:gap-5">
          <Button type="tertiary">🗃️ Download Starter File</Button>
          <Button type="tertiary">🗃️ 7 Day Calm Plan</Button>
          <Button type="tertiary">🗃️ Classroom Pack</Button>
        </div>
      </div>
    </section>
  );
}

export default ResourceCenter;
