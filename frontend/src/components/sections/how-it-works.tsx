import React from 'react';

const steps = [
  {
    title: "Choose deployment method",
    description:
      "Guardrail Sentinel offers flexible deployment options, including fully hosted or deploy in your own VPC, allowing organizations to choose the setup that best meets their operational and security needs.",
  },
  {
    title: "Deploy pre-built guardrails",
    description:
      "Configure and deploy guardrails from our pre-built collection, designed to mitigate common risks like PII leaks and hallucinations.",
  },
  {
    title: "Seamless integration",
    description:
      "Access OpenAI-compatible endpoints with a simple one-line change, enabling compatibility with any AI model, including GPT-4. Implement guardrails independently of your AI provider for comprehensive protection.",
  },
  {
    title: "Monitor and validate in real-time",
    description:
      "Real-time observability dashboards let you monitor your AI systems continuously, detecting risks before they lead to significant issues.",
  },
  {
    title: "Automate risk management",
    description:
      "Integrate Guardrail Sentinel with your CI/CD pipelines, ensuring constant, automated validation of your guardrails as your AI systems evolve and scale.",
  },
];

const HowItWorks = () => {
  return (
    <section className="bg-black text-white w-full max-w-[1920px] mx-auto py-14 px-4 lg:px-12 xl:px-24">
      <div className="flex flex-col gap-8 xl:gap-10">
        <h2 className="text-4xl lg:text-5xl font-bold text-center tracking-[-0.01em] text-red-600">
          How it works
        </h2>
        <div className="flex flex-col lg:flex-row lg:flex-wrap lg:justify-between lg:gap-x-12">
          {steps.map((step, index) => (
            <div
              key={index}
              className="flex gap-[30px] py-4 xl:py-9 px-0 xl:px-6 border-b border-gray-700 lg:w-[calc(50%_-_24px)] lg:max-w-[730px]"
            >
              <span className="text-2xl lg:text-3xl font-medium text-red-600">
                {index + 1}.
              </span>
              <div className="flex flex-col gap-6">
                <h3 className="text-xl lg:text-2xl font-semibold text-red-600">
                  {step.title}
                </h3>
                <p className="text-base font-normal leading-relaxed text-white/70">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
