"use client";

import Image from "next/image";

/**
 * Component showing AI detector companies that our app helps bypass
 */
const DetectorBypass = () => {
  const detectors = [
    {
      name: "GPTZero",
      logo: "/Companies-detectors/gptzero.webp",
    },
    {
      name: "Turnitin",
      logo: "/Companies-detectors/turnitin.webp",
    },
    {
      name: "Copyleaks",
      logo: "/Companies-detectors/copyleaks.webp",
    },
    {
      name: "ZeroGPT",
      logo: "/Companies-detectors/zerogpt.webp",
    },
    {
      name: "Grammarly",
      logo: "/Companies-detectors/grammarly.webp",
    },
    {
      name: "QuillBot",
      logo: "/Companies-detectors/quillbot.webp",
    },
  ];

  return (
    <div className="w-full mt-8">
      {/* Header Message */}
      <div className="mb-6 text-center">
        <h3 className="text-xl font-semibold text-gray-800 mb-2 font-lora">
          Bypass These AI Detectors
        </h3>
        <p className="text-sm text-gray-600 font-lora">
          Our advanced humanization engine helps you bypass all major AI
          detection tools
        </p>
      </div>

      {/* Detector Logos - Match textarea width and padding */}
      <div className="w-full px-8">
        <div className="flex flex-nowrap items-center justify-between gap-8 overflow-x-auto pb-3">
          {detectors.map((detector) => (
            <div key={detector.name} className="flex-shrink-0">
              <div className="bg-white/80 backdrop-blur-sm rounded-lg p-5 border border-gray-200 shadow-sm">
                <Image
                  src={detector.logo}
                  alt={`${detector.name} AI detector`}
                  width={120}
                  height={60}
                  className="h-14 w-auto object-contain"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DetectorBypass;
