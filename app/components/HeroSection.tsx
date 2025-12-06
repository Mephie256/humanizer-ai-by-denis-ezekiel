"use client";

import { useState } from "react";
import Badge from "@/app/components/Badge";
import SimpleTextInput from "@/app/components/SimpleTextInput";
import FeatureHighlights from "@/app/components/FeatureHighlights";
import DetectorBypass from "@/app/components/DetectorBypass";

/**
 * Hero section component for the AI Text Humanizer app
 * Features the main value proposition and call-to-action with advanced processing
 */
const HeroSection = () => {
  const [result, setResult] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [processingStage, setProcessingStage] = useState("");
  const [confidence, setConfidence] = useState(0);
  const [metrics, setMetrics] = useState<any>(null);
  const [error, setError] = useState("");

  /**
   * Handle text submission with advanced humanization engine
   */
  const handleTextSubmit = async (text: string) => {
    console.log(
      "Processing text with advanced AI humanization engine:",
      text.substring(0, 100) + "..."
    );
    setIsLoading(true);
    setError("");
    setProcessingStage(
      "Initializing strategic AI pattern bypass with readability focus..."
    );

    try {
      // Call the sophisticated humanization API
      const response = await fetch("/api/humanize", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          text,
          options: {
            intensity: "heavy", // ULTRA-AGGRESSIVE mode
            style: "casual", // Maximum human authenticity
            preserveFormatting: true,
            targetReadability: "simple", // Simpler = more human
            addPersonalTouches: true, // Maximum personality injection
            maintainTechnicalTerms: false, // Complete technical destruction
          },
          context: {
            targetStyle: "casual", // Maximum casualness
            intensity: "heavy", // ULTRA-AGGRESSIVE intensity
            preserveTerms: [], // Preserve nothing
            userPreferences: {
              maintainFormality: false, // Destroy formality
              addPersonalTouch: true, // Maximum personality
              preserveTechnicalTerms: false, // Nuclear technical destruction
              targetAudience: "general",
              emotionalTone: "engaging", // Maximum engagement
            },
          },
        }),
      });

      if (!response.ok) {
        throw new Error(`Processing failed: ${response.statusText}`);
      }

      const data = await response.json();

      if (data.success) {
        setResult(data.data.result.humanizedText);
        setConfidence(Math.round(data.data.result.confidence));
        setMetrics(data.data.metrics);
        setProcessingStage(
          "Complete! Text successfully humanized with strategic pattern transformation."
        );

        // Save to history
        try {
          await fetch("/api/history", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              "X-Session-Id": "demo-session",
            },
            body: JSON.stringify({
              entry: {
                originalText: text,
                humanizedText: data.data.result.humanizedText,
                confidence: data.data.result.confidence,
                transformations: data.data.result.transformations,
                processingTime: data.data.result.processingTime,
                settings: {
                  style: "professional",
                  intensity: "medium",
                },
                metrics: {
                  wordCount: data.data.metrics.wordCount,
                  characterCount: data.data.metrics.characterCount,
                  readabilityScore: data.data.metrics.readabilityScore,
                  aiRiskLevel: data.data.metrics.aiRiskLevel,
                },
              },
            }),
          });
        } catch (historyError) {
          console.warn("Failed to save to history:", historyError);
        }
      } else {
        throw new Error(data.error || "Processing failed");
      }
    } catch (error) {
      console.error("Error humanizing text:", error);
      setError(
        error instanceof Error
          ? error.message
          : "An error occurred during processing"
      );
      setResult("");
      setConfidence(0);
      setMetrics(null);
    } finally {
      setIsLoading(false);
      setProcessingStage("");
    }
  };

  return (
    <section className="pt-36 pb-32 sm:pt-40 sm:pb-36 lg:pt-44 lg:pb-40 overflow-hidden h-[100dvh] min-h-max flex items-center relative">
      {/* Background Decorative Elements - Fixed to viewport */}

      {/* Top-left gradient blur */}
      <div
        className="fixed top-0 left-0 -translate-x-[54%] -translate-y-[70%] w-2/5 rounded-full aspect-square bg-blue-600/80
        backdrop-filter blur-[100px] opacity-70 z-0"
      />

      {/* Bottom-right gradient blur */}
      <div
        className="fixed bottom-0 right-0 translate-x-[54%] translate-y-[70%] w-2/5 rounded-full aspect-square bg-purple-600/80
        backdrop-filter blur-[100px] opacity-70 z-0"
      />

      {/* Top-right gradient circles */}
      <div
        className="fixed min-w-[300px] w-[48%] md:w-2/5 aspect-square rounded-full bg-gradient-to-r from-blue-400/20 right-0
        -translate-y-[40%] translate-x-[40%] top-0 z-0 blur-[80px]"
      >
        <div className="inset-[10%] rounded-full bg-gradient-to-l from-blue-400/40 blur-[60px]">
          <div className="absolute inset-[20%] rounded-full bg-gradient-to-l from-blue-400/60 blur-[40px]" />
        </div>
      </div>

      {/* Bottom-left gradient circles */}
      <div
        className="fixed min-w-[300px] w-[48%] md:w-2/5 aspect-square rounded-full bg-gradient-to-l from-purple-400/20 left-0
        translate-y-[40%] -translate-x-[40%] bottom-0 z-0 blur-[80px]"
      >
        <div className="inset-[10%] rounded-full bg-gradient-to-r from-purple-400/60 blur-[60px]">
          <div className="absolute inset-[20%] rounded-full bg-gradient-to-r from-purple-400/80 blur-[40px]" />
        </div>
      </div>

      {/* Main Content */}
      <div className="mx-auto lg:max-w-7xl w-full px-5 sm:px-10 md:px-12 lg:px-5 relative z-10">
        <div className="text-center flex flex-col items-center space-y-10">
          {/* Main Headline */}
          <h1 className="text-3xl md:text-4xl lg:text-5xl/tight xl:text-6xl/tight font-bold max-w-5xl font-lora tracking-tight italic text-center">
            <div style={{ color: "#155eef" }}>Transform AI Text into</div>
            <div className="text-4xl md:text-5xl lg:text-6xl/tight xl:text-7xl/tight bg-gradient-to-r from-emerald-500 via-teal-500 to-blue-500 bg-clip-text text-transparent whitespace-nowrap">
              Natural,{" "}
              <span className="font-lora italic font-normal">
                Human-Like Writing
              </span>
            </div>
          </h1>

          {/* Subheadline */}
          <p className="text-base text-gray-700 text-center max-w-xl font-lora leading-relaxed">
            Make your AI-generated content sound authentic and engaging. Rewrite
            text to bypass detection while preserving meaning and improving
            readability.
          </p>

          {/* Simple Text Input Component */}
          <SimpleTextInput
            placeholder="Paste your AI-generated text here..."
            onSubmit={handleTextSubmit}
            result={result}
            isLoading={isLoading}
            confidence={confidence}
            error={error}
          />

          {/* Detector Bypass Component */}
          <DetectorBypass />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
