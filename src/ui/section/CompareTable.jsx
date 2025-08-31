import { comparisonData } from '../../utils';

function CompareTable() {
  return (
    <section className="px-3">
      <div className="mx-auto max-w-7xl">
        <h2 className="mb-6 text-2xl font-bold">
          Why Choose Mindery Kids Over Others?
        </h2>
        <div className="overflow-x-auto">
          <table className="min-w-full overflow-hidden rounded-lg border border-gray-200">
            <thead className="bg-indigo-50 text-left text-sm font-semibold">
              <tr>
                <th className="border-b px-4 py-3">Feature</th>
                <th className="border-b px-4 py-3">Mindery Kids</th>
                <th className="border-b px-4 py-3">Other Apps</th>
              </tr>
            </thead>
            <tbody className="text-sm text-gray-700">
              {comparisonData.map((item, index) => (
                <tr
                  key={index}
                  className="transition duration-300 odd:bg-white even:bg-stone-50 hover:bg-indigo-50">
                  <td className="border-b px-4 py-3 font-medium">
                    {item.feature}
                  </td>
                  <td className="border-b px-4 py-3">{item.mindery}</td>
                  <td className="border-b px-4 py-3">{item.other}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

export default CompareTable;
