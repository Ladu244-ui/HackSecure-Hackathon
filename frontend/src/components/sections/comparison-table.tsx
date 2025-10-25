import { Check } from 'lucide-react';

const features = [
  { name: 'Input and Output Validation', openSource: true, pro: true },
  { name: '65+ library of open-source Guardrails Hub', openSource: true, pro: true },
  { name: 'Validate while streaming outputs', openSource: true, pro: true },
  { name: 'OTel-compatible telemetry', openSource: true, pro: true },
  { name: 'Managed Guardrails service in your VPC', openSource: false, pro: true },
  { name: 'Create custom guards via API', openSource: false, pro: true },
  { name: 'Private Guardrails Hub for org & customer validators', openSource: false, pro: true },
  { name: 'Managed GPUs for ML-based guards', openSource: false, pro: true },
  { name: 'Dedicated dashboard for monitoring and observability', openSource: false, pro: true },
  { name: '24 hour SLA for support issues*', openSource: false, pro: true },
  { name: 'CI/CD for public and private validators', openSource: false, pro: true },
];

const Checkmark = () => <Check className="text-red-600 w-6 h-6" />;

const ComparisonTable = () => {
  return (
    <section className="bg-black py-16 px-4 md:px-12 lg:px-24">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-[48px] font-bold text-center text-red-600 mb-12">
          Comparing Guardrail Sentinel Features
        </h2>

        {/* Desktop Table View */}
        <div className="hidden lg:grid grid-cols-4 text-white">
          <div className="col-span-2 font-semibold text-lg p-4 border-b border-gray-700">
            Feature
          </div>
          <div className="col-span-1 text-center font-semibold text-lg p-4 border-b border-gray-700">
            Open Source
          </div>
          <div className="col-span-1 text-center font-semibold text-lg p-4 border-b border-gray-700">
            Pro
          </div>

          {features.flatMap((feature, index) => {
            const rowBgClass = index % 2 !== 0 ? 'bg-white/5' : '';

            return [
              <div
                className={`col-span-2 p-4 border-b border-gray-700 ${rowBgClass}`}
                key={`${feature.name}-name`}
              >
                {feature.name}
              </div>,
              <div
                className={`col-span-1 p-4 border-b border-gray-700 flex justify-center items-center ${rowBgClass}`}
                key={`${feature.name}-os`}
              >
                {feature.openSource && <Checkmark />}
              </div>,
              <div
                className={`col-span-1 p-4 border-b border-gray-700 flex justify-center items-center ${rowBgClass}`}
                key={`${feature.name}-pro`}
              >
                {feature.pro && <Checkmark />}
              </div>,
            ];
          })}
        </div>

        {/* Mobile View */}
        <div className="lg:hidden space-y-4 text-white">
          {features.map((feature, index) => (
            <div key={index} className="bg-gray-900 rounded-lg p-4 border border-gray-700">
              <p className="font-semibold text-base mb-3">{feature.name}</p>
              <div className="flex justify-between items-center border-t border-gray-700 pt-3">
                <span className="text-gray-400">Open Source</span>
                {feature.openSource ? (
                  <Checkmark />
                ) : (
                  <span className="text-gray-400 text-lg">-</span>
                )}
              </div>
              <div className="flex justify-between items-center mt-2">
                <span className="text-gray-400">Pro</span>
                {feature.pro ? (
                  <Checkmark />
                ) : (
                  <span className="text-gray-400 text-lg">-</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ComparisonTable;
