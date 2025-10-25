'use client';

import Image from "next/image";

type FinalCtaSectionProps = {
  primaryColor?: string; // background
  textColor?: string;    // body text
  accentColor?: string;  // headings and buttons
};

const FinalCtaSection = ({
  primaryColor = '#000000',
  textColor = '#FFFFFF',
  accentColor = '#EF4444',
}: FinalCtaSectionProps) => {
  return (
    <>

      {/* Footer */}
      <footer
        className="w-full py-12 mt-12 flex flex-col items-center justify-center"
        style={{ backgroundColor: primaryColor, color: textColor }}
      >
        <p className="text-sm md:text-base">&copy; {new Date().getFullYear()} Guardrail Sentinel. All rights reserved.</p>
        <div className="flex gap-6 mt-4">
          <a href="#" className="hover:text-red-600 transition">{`Terms`}</a>
          <a href="#" className="hover:text-red-600 transition">{`Privacy`}</a>
          <a href="#" className="hover:text-red-600 transition">{`Contact`}</a>
        </div>
      </footer>
    </>
  );
};

export default FinalCtaSection;
