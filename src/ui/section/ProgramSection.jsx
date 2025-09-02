function ProgramSection() {
  return (
    <section className="px-3">
      <div className="mx-auto max-w-7xl">
        <h2 className="text-2xl font-medium text-stone-800 lg:text-4xl">
          Programs for Every Age
        </h2>
        <p className="my-3 text-xs text-stone-600 lg:text-sm">
          Pick a track or mix and match. Each program grows with your child.
        </p>

        <div className="flex flex-col gap-6">
          {/*  */}
          <div className="flex items-center justify-between gap-4 lg:gap-6">
            <div className="h-60 w-full rounded-xl bg-stone-200 md:h-[400px] md:w-1/3 lg:h-[600px]"></div>
            <div className="w-full md:basis-2/3">
              <h3 className="mb-4 text-base font-semibold lg:text-2xl">
                Little Explorers (4-6)
              </h3>
              <p className="text-sm text-stone-700 lg:text-base">
                Three to five-minute stories with animal friends that teach
                belly-breathing, noticing sounds, and gentle stretching.
              </p>

              <div className="mt-3">
                <button className="inline-block cursor-pointer rounded-full border border-stone-300 px-4 py-1.5 text-sm font-medium capitalize transition-all duration-300 hover:bg-stone-500 hover:text-stone-50 focus:bg-stone-500 focus:text-stone-50 focus:ring-2 focus:ring-stone-500 focus:ring-offset-2 focus:outline-none lg:px-5 lg:py-2">
                  cozy corner
                </button>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between gap-4 lg:gap-6">
            <div className="h-60 w-full rounded-xl bg-stone-200 md:order-2 md:h-[400px] md:w-1/3 lg:h-[600px]"></div>
            <div className="w-full md:order-1 md:basis-2/3">
              <h3 className="mb-4 text-base font-semibold lg:text-2xl">
                Little Explorers (4-6)
              </h3>
              <p className="text-sm text-stone-700 lg:text-base">
                Three to five-minute stories with animal friends that teach
                belly-breathing, noticing sounds, and gentle stretching.
              </p>

              <div className="mt-3">
                <button className="inline-block cursor-pointer rounded-full border border-stone-300 px-4 py-1.5 text-sm font-medium capitalize transition-all duration-300 hover:bg-stone-500 hover:text-stone-50 focus:bg-stone-500 focus:text-stone-50 focus:ring-2 focus:ring-stone-500 focus:ring-offset-2 focus:outline-none lg:px-5 lg:py-2">
                  cozy corner
                </button>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4 md:gap-6">
            <div className="h-60 w-full rounded-xl bg-stone-200 md:h-72 md:w-1/3 lg:h-96"></div>
            <div className="w-full md:basis-2/3">
              <h3 className="mb-4 text-base font-semibold lg:text-2xl">
                Little Explorers (4-6)
              </h3>
              <p className="text-sm text-stone-700 lg:text-base">
                Three to five-minute stories with animal friends that teach
                belly-breathing, noticing sounds, and gentle stretching.
              </p>

              <div className="mt-3">
                <button className="inline-block cursor-pointer rounded-full border border-stone-300 px-4 py-1.5 text-sm font-medium capitalize transition-all duration-300 hover:bg-stone-500 hover:text-stone-50 focus:bg-stone-500 focus:text-stone-50 focus:ring-2 focus:ring-stone-500 focus:ring-offset-2 focus:outline-none lg:px-5 lg:py-2">
                  cozy corner
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ProgramSection;
