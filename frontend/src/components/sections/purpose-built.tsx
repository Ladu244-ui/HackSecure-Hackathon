import Image from "next/image";

const features = [
  {
    icon: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/a1cf2c17-b21e-4987-b986-b62b1dfba64c-guardrailsai-com/assets/svgs/hub_ebb142c4-5.svg",
    text: "Centralized library of pre-built, customizable validators covering every aspect of GenAI risk.",
  },
  {
    icon: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/a1cf2c17-b21e-4987-b986-b62b1dfba64c-guardrailsai-com/assets/svgs/performance_3e0897c9-6.svg",
    text: "GPU-based infrastructure for fast, low-latency validations, seamlessly integrated in your cloud.",
  },
  {
    icon: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/a1cf2c17-b21e-4987-b986-b62b1dfba64c-guardrailsai-com/assets/svgs/monitoring_e5f75043-7.svg",
    text: "Real-time monitoring and auditing, providing continuous visibility across all AI endpoints.",
  },
  {
    icon: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/a1cf2c17-b21e-4987-b986-b62b1dfba64c-guardrailsai-com/assets/svgs/security_b4e5bbb2-8.svg",
    text: "State-of-the-art safeguards, protecting sensitive information and ensuring ethical content.",
  },
];

const PurposeBuilt = () => {
  return (
    <div className="relative z-10 overflow-hidden bg-black">
      <section className="relative flex flex-col items-center gap-[112px] px-4 py-16 md:px-12 lg:px-24">
        <Image
          alt=""
          width={1556}
          height={1609}
          className="absolute -right-[408px] top-1/2 -z-10 -translate-y-1/2"
          src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/a1cf2c17-b21e-4987-b986-b62b1dfba64c-guardrailsai-com/assets/images/images_5.png"
        />
        <Image
          alt=""
          width={845}
          height={1722}
          className="absolute -left-[228px] top-1/2 -z-10 -translate-y-1/2"
          src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/a1cf2c17-b21e-4987-b986-b62b1dfba64c-guardrailsai-com/assets/images/images_6.png"
        />
        <div className="flex flex-col items-center gap-12 text-center">
          <h2 className="max-w-[1202px] text-5xl font-bold leading-tight text-white">
            Purpose-built to ensure GenAI success across the enterprise
          </h2>
          <p className="max-w-[900px] text-lg leading-relaxed text-white/70">
            Say goodbye to data leaks, jailbreaks, hallucinations, and unreliable
            outputs. Guardrail Sentinel is a managed service designed to create and
            deploy runtime guardrails for GenAI applications. Secure any of your
            LLM endpoints, and deliver more accurate and ethical AI experiences.
          </p>
        </div>

        <div className="grid w-full max-w-7xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <article
              key={index}
              className="flex h-full w-full flex-col gap-6 rounded-3xl border border-red-600/50 bg-black p-8 text-left xl:gap-12 xl:p-12"
            >
              <Image alt="" width={50} height={50} src={feature.icon} />
              <h3 className="max-w-[222px] text-lg font-normal leading-relaxed text-white">
                {feature.text}
              </h3>
            </article>
          ))}
        </div>

        <a
          href="https://github.com/guardrails-ai/guardrails"
          className="w-max rounded-full bg-red-600 px-8 pb-[20px] pt-[28px] text-lg font-medium text-black transition-transform hover:brightness-90"
        >
          Get the OSS package
        </a>
      </section>
    </div>
  );
};

export default PurposeBuilt;
