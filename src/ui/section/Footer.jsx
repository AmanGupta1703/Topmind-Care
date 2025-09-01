import { contactNav, legalNav } from '../../utils';

function Footer() {
  return (
    <footer className="mt-10 bg-stone-50 px-3 py-5">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col items-center justify-center pb-4 text-center md:flex-row md:justify-between">
          <h2 className="text-xl font-semibold md:self-start">Topmind Care</h2>

          <FooterNavigation heading="Contact" items={contactNav} />
          <FooterNavigation heading="Legal" items={legalNav} />
        </div>
      </div>
    </footer>
  );
}

export default Footer;

function FooterNavigation({ heading, items }) {
  return (
    <div className="mt-2">
      <h4 className="text-sm font-medium text-stone-800">{heading}</h4>
      {items.map((item) => (
        <span key={item.id}>
          <a
            className="mr-1 inline-block text-sm text-blue-500 capitalize"
            href={item.href}>
            {item.label}
          </a>
        </span>
      ))}
    </div>
  );
}
