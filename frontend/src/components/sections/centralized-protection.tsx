import Image from "next/image";

type CentralizedProtectionProps = {
  primaryColor: string; // background color
  textColor?: string; // main text color (default white)
  accentColor?: string; // for titles or highlights (default grey/black)
};

const cardData = [
  {
    title: "Industry Leading Guardrails Collection",
    description:
      "Access the industry's largest collection of customizable AI guardrails—or build your own—and deploy through a private hub for full control over your protection.",
  },
  {
    title: "High-Performance Guardrails Engine",
    description:
      "Launch custom AI guardrails in minutes through our managed service, with easy-to-use APIs for tailored guardrails and optimized infrastructure that ensures seamless parallelization and streaming for performance at scale.",
  },
  {
    title: "Real-Time Guardrails Monitoring",
    description:
      "Monitor AI risks in real time with comprehensive observability dashboards that let you track, alert, and respond to GenAI failures across your applications.",
  },
];

const CentralizedProtection = ({
  primaryColor,
  textColor = "#FFFFFF",
  accentColor = "#D1D5DB", // light grey by default
}: CentralizedProtectionProps) => {
  return (
    <section className="py-16 px-4 lg:px-24" style={{ backgroundColor: primaryColor }}>
      <h2
        className="text-center text-[48px] font-normal leading-[1.2] tracking-[-0.01em] mb-12"
        style={{ color: accentColor }}
      >
        Centralized GenAI Protection
        <br />
        for Your Organization
      </h2>
      <Image
        src="/system_image.jpg"
        alt="Centralized GenAI Protection architecture diagram"
        width={1820}
        height={854}
        className="w-full h-auto rounded-lg shadow-lg"
      />

    </section>
  );
};

export default CentralizedProtection;
