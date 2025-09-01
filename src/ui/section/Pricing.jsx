import { Button } from '../';
import { plans } from '../../utils';

function Pricing() {
  return (
    <section className="px-3 py-4 lg:py-8">
      <div className="mx-auto max-w-7xl">
        <div className="space-y-3 text-center">
          <h2 className="text-xl font-semibold lg:text-3xl">
            {' '}
            Choose your plan
          </h2>
          <p className="text-sm text-stone-600">
            Start free, cancel anytime. No hidden charges
          </p>
        </div>

        <div className="mt-5 grid justify-items-center gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-0">
          {plans.map((item) => (
            <PricingCard key={item.title} {...item} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Pricing;

function PricingCard({ title, subtitle, price, features, buttonText }) {
  return (
    <div className="flex w-xs max-w-full flex-col justify-between rounded-2xl border border-stone-200 bg-white p-8 shadow-md transition hover:shadow-xl">
      {/* Header */}
      <div className="space-y-2 text-center">
        <h3 className="text-2xl font-bold text-stone-800">{title}</h3>
        <p className="text-sm text-stone-500">{subtitle}</p>
        <span className="mt-3 inline-block text-3xl font-semibold text-indigo-600">
          {price}
        </span>
      </div>

      {/* Features */}
      <div className="mt-8 space-y-3">
        {features.map((feature, idx) => (
          <div key={idx} className="flex items-center gap-2 text-stone-700">
            <span className="text-lg">✅</span>
            <span className="text-sm">{feature}</span>
          </div>
        ))}
      </div>

      {/* Button */}
      <div className="mt-8">
        <Button type="primary">{buttonText}</Button>
      </div>
    </div>
  );
}
