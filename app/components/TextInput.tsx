"use client";

import { useState, useRef, useEffect } from "react";
import {
  Check,
  Copy,
  Sparkles,
  Loader,
  FileText,
  CheckCircle,
  Wand2,
  Zap,
  Brain,
  Target,
  TrendingUp,
  Shield,
  Clipboard,
} from "lucide-react";
import Icon from "@/app/components/Icon";

/**
 * Props interface for the TextInput component
 */
interface TextInputProps {
  placeholder?: string;
  label?: string;
  onSubmit?: (text: string) => void;
  buttonText?: string;
  className?: string;
  result?: string;
  isLoading?: boolean;
  processingStage?: string;
  confidence?: number;
  metrics?: any;
  error?: string;
}

/**
 * TextInput component with glassmorphism design for AI text humanization
 * Features a text area with action button and trust indicators
 */
const TextInput = ({
  placeholder = "Enter your AI-generated text that you want to humanize...",
  label = "Paste your AI-generated text here",
  onSubmit,
  buttonText = "Humanize Text Now",
  className = "",
  result,
  isLoading = false,
  processingStage,
  confidence,
  metrics,
  error,
}: TextInputProps) => {
  // State to manage the input text
  const [inputText, setInputText] = useState("");
  const [copySuccess, setCopySuccess] = useState(false);
  const [wordCount, setWordCount] = useState(0);
  const [charCount, setCharCount] = useState(0);
  const [isFocused, setIsFocused] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  /**
   * Handle copying result to clipboard
   */
  const handleCopyResult = async () => {
    if (result) {
      try {
        await navigator.clipboard.writeText(result);
        setCopySuccess(true);
        // Reset copy success message after 2 seconds
        setTimeout(() => setCopySuccess(false), 2000);
      } catch (err) {
        console.error("Failed to copy text: ", err);
      }
    }
  };

  /**
   * Handle form submission
   */
  const handleSubmit = () => {
    if (inputText.trim() && onSubmit) {
      onSubmit(inputText.trim());
    }
  };

  /**
   * Handle text area change
   */
  const handleTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const text = e.target.value;
    setInputText(text);
    setWordCount(text.trim() ? text.trim().split(/\s+/).length : 0);
    setCharCount(text.length);
  };

  /**
   * Handle paste from clipboard
   */
  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      setInputText(text);
      setWordCount(text.trim() ? text.trim().split(/\s+/).length : 0);
      setCharCount(text.length);
    } catch (err) {
      console.error("Failed to read clipboard contents: ", err);
    }
  };

  return (
    <div className={`w-full max-w-7xl mx-auto ${className}`}>
      <div
        className={`grid grid-cols-1 gap-8 ${result ? "lg:grid-cols-2" : ""}`}
      >
        {/* Enhanced Input Section */}
        <div className="relative group">
          {/* Animated border gradient */}
          <div className="absolute -inset-0.5 bg-gradient-to-r from-emerald-500 via-teal-500 to-blue-500 rounded-3xl blur opacity-20 group-hover:opacity-40 transition duration-1000 group-hover:duration-200 animate-pulse"></div>

          <div className="relative bg-white/90 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl p-8 hover:shadow-3xl transition-all duration-500">
            <div className="space-y-6">
              {/* Enhanced Input Label with Icons */}
              <div className="flex items-center justify-between">
                <label className="flex items-center gap-3 text-lg font-semibold text-gray-800 font-lora">
                  <div className="p-2 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-xl shadow-lg">
                    <Brain size={20} className="text-white" />
                  </div>
                  <span className="bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                    AI Text Input
                  </span>
                </label>

                {/* Live Stats */}
                <div className="flex items-center gap-4 text-sm text-gray-500">
                  <span className="flex items-center gap-1">
                    <FileText size={14} className="text-emerald-500" />
                    {wordCount} words
                  </span>
                  <span className="flex items-center gap-1">
                    <Target size={14} className="text-teal-500" />
                    {charCount} chars
                  </span>
                </div>
              </div>

              {/* Enhanced Text Area with Floating Elements */}
              <div className="relative group/textarea">
                {/* Floating decoration elements */}
                <div className="absolute -top-2 -left-2 w-4 h-4 bg-gradient-to-r from-emerald-400 to-teal-400 rounded-full opacity-60 animate-bounce delay-100"></div>
                <div className="absolute -top-1 -right-3 w-3 h-3 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full opacity-60 animate-bounce delay-300"></div>
                <div className="absolute -bottom-2 -left-3 w-2 h-2 bg-gradient-to-r from-pink-400 to-rose-400 rounded-full opacity-60 animate-bounce delay-500"></div>

                <textarea
                  ref={textareaRef}
                  value={inputText}
                  onChange={handleTextChange}
                  onFocus={() => setIsFocused(true)}
                  onBlur={() => setIsFocused(false)}
                  className={`w-full h-72 p-8 border-2 rounded-2xl resize-none transition-all duration-300 placeholder-gray-400 font-lora text-gray-700 leading-relaxed text-lg bg-gradient-to-br from-gray-50/50 to-white/80 backdrop-blur-sm shadow-inner ${
                    isFocused
                      ? "border-emerald-400 shadow-lg shadow-emerald-100 bg-white/90"
                      : "border-gray-200 hover:border-gray-300"
                  } focus:outline-none focus:ring-4 focus:ring-emerald-100`}
                  placeholder="✨ Paste your AI-generated text here and watch the magic happen! Transform robotic content into natural, engaging writing that feels authentically human..."
                />

                {/* Enhanced Paste Button */}
                <button
                  onClick={handlePaste}
                  className="absolute bottom-6 right-6 p-3 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-xl shadow-lg hover:shadow-xl hover:scale-110 transition-all duration-200 group/paste"
                  title="Paste from clipboard"
                >
                  <Clipboard
                    size={16}
                    className="text-white group-hover/paste:scale-110 transition-transform"
                  />
                </button>

                {/* Character limit indicator */}
                <div className="absolute bottom-6 left-6 flex items-center gap-2">
                  <div
                    className={`w-2 h-2 rounded-full ${
                      charCount > 5000
                        ? "bg-red-400"
                        : charCount > 3000
                        ? "bg-yellow-400"
                        : "bg-emerald-400"
                    } animate-pulse`}
                  ></div>
                  <span className="text-xs text-gray-500 font-medium">
                    {charCount > 5000
                      ? "Long text"
                      : charCount > 1000
                      ? "Good length"
                      : "Add more text"}
                  </span>
                </div>
              </div>

              {/* Enhanced Action Button */}
              <div className="flex justify-center pt-4">
                <button
                  onClick={handleSubmit}
                  disabled={!inputText.trim() || isLoading}
                  className="group/btn relative px-12 py-4 bg-gradient-to-r from-emerald-500 via-teal-500 to-blue-500 text-white rounded-2xl font-bold text-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center gap-3 overflow-hidden"
                >
                  {/* Animated background */}
                  <div className="absolute inset-0 bg-gradient-to-r from-emerald-600 via-teal-600 to-blue-600 opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300"></div>

                  {/* Button content */}
                  <div className="relative flex items-center gap-3">
                    {isLoading ? (
                      <>
                        <Loader size={24} className="animate-spin" />
                        <span className="animate-pulse">
                          {processingStage ? "Transforming..." : "Analyzing..."}
                        </span>
                      </>
                    ) : (
                      <>
                        <Wand2
                          size={24}
                          className="group-hover/btn:rotate-12 transition-transform duration-300"
                        />
                        <span>Humanize My Text</span>
                        <Sparkles size={20} className="animate-pulse" />
                      </>
                    )}
                  </div>

                  {/* Shine effect */}
                  <div className="absolute inset-0 -skew-x-12 bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover/btn:opacity-100 group-hover/btn:animate-shine"></div>
                </button>
              </div>

              {/* Enhanced Processing Stage Indicator */}
              {isLoading && processingStage && (
                <div className="text-center bg-gradient-to-r from-emerald-50 to-teal-50 rounded-2xl p-6 border border-emerald-100">
                  <div className="flex items-center justify-center gap-3 mb-3">
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-emerald-500 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-teal-500 rounded-full animate-bounce delay-100"></div>
                      <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce delay-200"></div>
                    </div>
                  </div>
                  <p className="text-sm text-emerald-700 font-medium">
                    {processingStage}
                  </p>
                </div>
              )}

              {/* Enhanced Error Display */}
              {error && (
                <div className="bg-gradient-to-r from-red-50 to-pink-50 border border-red-200 rounded-2xl p-6">
                  <div className="flex items-center gap-3 text-red-700 mb-2">
                    <div className="p-2 bg-red-100 rounded-lg">
                      <Shield size={16} className="text-red-600" />
                    </div>
                    <span className="font-semibold">Processing Error</span>
                  </div>
                  <p className="text-sm text-red-600 ml-11">{error}</p>
                </div>
              )}

              {/* Enhanced Quick Stats */}
              <div className="flex justify-center items-center gap-8 text-sm text-gray-600 pt-4 bg-gradient-to-r from-gray-50 to-white rounded-2xl p-4 border border-gray-100">
                <div className="flex items-center gap-2 group/stat hover:scale-105 transition-transform">
                  <div className="p-2 bg-gradient-to-r from-emerald-100 to-teal-100 rounded-lg group-hover/stat:shadow-lg transition-shadow">
                    <TrendingUp size={16} className="text-emerald-600" />
                  </div>
                  <div>
                    <div className="font-bold text-emerald-600">1,247+</div>
                    <div className="text-xs text-gray-500">Texts Today</div>
                  </div>
                </div>
                <div className="flex items-center gap-2 group/stat hover:scale-105 transition-transform">
                  <div className="p-2 bg-gradient-to-r from-blue-100 to-purple-100 rounded-lg group-hover/stat:shadow-lg transition-shadow">
                    <CheckCircle size={16} className="text-blue-600" />
                  </div>
                  <div>
                    <div className="font-bold text-blue-600">99.2%</div>
                    <div className="text-xs text-gray-500">Success Rate</div>
                  </div>
                </div>
                <div className="flex items-center gap-2 group/stat hover:scale-105 transition-transform">
                  <div className="p-2 bg-gradient-to-r from-purple-100 to-pink-100 rounded-lg group-hover/stat:shadow-lg transition-shadow">
                    <Zap size={16} className="text-purple-600" />
                  </div>
                  <div>
                    <div className="font-bold text-purple-600">&lt; 2s</div>
                    <div className="text-xs text-gray-500">Avg Speed</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Enhanced Result Section */}
        {(result || confidence || metrics) && (
          <div className="relative group">
            {/* Animated border gradient for result */}
            <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-3xl blur opacity-20 group-hover:opacity-40 transition duration-1000 group-hover:duration-200 animate-pulse"></div>

            <div className="relative bg-white/90 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl p-8 hover:shadow-3xl transition-all duration-500 animate-in slide-in-from-right">
              <div className="space-y-6 h-full">
                {/* Enhanced Result Header */}
                <div className="flex items-center justify-between">
                  <label className="flex items-center gap-3 text-lg font-semibold text-gray-800 font-lora">
                    <div className="p-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl shadow-lg">
                      <Sparkles size={20} className="text-white" />
                    </div>
                    <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                      Humanized Result
                    </span>
                  </label>

                  {confidence && confidence > 0 && (
                    <div className="flex items-center gap-3">
                      <div className="text-sm text-gray-500 font-medium">
                        Confidence:
                      </div>
                      <div
                        className={`px-4 py-2 rounded-xl text-sm font-bold shadow-lg ${
                          confidence >= 90
                            ? "bg-gradient-to-r from-emerald-100 to-green-100 text-emerald-800 border border-emerald-200"
                            : confidence >= 80
                            ? "bg-gradient-to-r from-blue-100 to-cyan-100 text-blue-800 border border-blue-200"
                            : confidence >= 70
                            ? "bg-gradient-to-r from-yellow-100 to-orange-100 text-yellow-800 border border-yellow-200"
                            : "bg-gradient-to-r from-red-100 to-pink-100 text-red-800 border border-red-200"
                        }`}
                      >
                        {confidence}%
                      </div>
                    </div>
                  )}
                </div>

                {/* Enhanced Result Display */}
                {result && (
                  <div className="relative group/result">
                    <div className="absolute -inset-1 bg-gradient-to-r from-blue-200 via-purple-200 to-pink-200 rounded-2xl opacity-20 group-hover/result:opacity-30 transition-opacity blur"></div>
                    <div className="relative w-full h-72 p-8 border-2 border-gray-200 rounded-2xl bg-gradient-to-br from-gray-50/80 to-white/90 backdrop-blur-sm font-lora text-gray-700 leading-relaxed text-lg overflow-y-auto whitespace-pre-wrap shadow-inner hover:shadow-lg transition-shadow">
                      {result}
                    </div>
                  </div>
                )}

                {/* Enhanced Metrics Display */}
                {metrics && (
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-6 bg-gradient-to-r from-gray-50 to-white rounded-2xl border border-gray-100 shadow-inner">
                    <div className="text-center group/metric hover:scale-105 transition-transform">
                      <div className="text-2xl font-bold text-blue-600 mb-1">
                        {metrics.wordCount}
                      </div>
                      <div className="text-xs text-gray-500 font-medium">
                        Words
                      </div>
                    </div>
                    <div className="text-center group/metric hover:scale-105 transition-transform">
                      <div className="text-2xl font-bold text-emerald-600 mb-1">
                        {metrics.readabilityScore}
                      </div>
                      <div className="text-xs text-gray-500 font-medium">
                        Readability
                      </div>
                    </div>
                    <div className="text-center group/metric hover:scale-105 transition-transform">
                      <div className="text-2xl font-bold text-purple-600 mb-1">
                        {metrics.transformationsCount}
                      </div>
                      <div className="text-xs text-gray-500 font-medium">
                        Changes
                      </div>
                    </div>
                    <div className="text-center group/metric hover:scale-105 transition-transform">
                      <div
                        className={`text-2xl font-bold mb-1 ${
                          metrics.aiRiskLevel === "low"
                            ? "text-emerald-600"
                            : metrics.aiRiskLevel === "medium"
                            ? "text-yellow-600"
                            : "text-red-600"
                        }`}
                      >
                        {metrics.aiRiskLevel?.toUpperCase()}
                      </div>
                      <div className="text-xs text-gray-500 font-medium">
                        AI Risk
                      </div>
                    </div>
                  </div>
                )}

                {/* Enhanced Copy Button */}
                {result && (
                  <div className="flex justify-center pt-4">
                    <button
                      onClick={handleCopyResult}
                      className="group/copy relative px-10 py-4 bg-gradient-to-r from-emerald-500 to-green-500 text-white rounded-2xl font-bold text-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105 flex items-center gap-3 overflow-hidden"
                    >
                      {/* Animated background */}
                      <div className="absolute inset-0 bg-gradient-to-r from-emerald-600 to-green-600 opacity-0 group-hover/copy:opacity-100 transition-opacity duration-300"></div>

                      {/* Button content */}
                      <div className="relative flex items-center gap-3">
                        {copySuccess ? (
                          <>
                            <Check
                              size={24}
                              className="text-white animate-bounce"
                            />
                            <span>Copied Successfully!</span>
                          </>
                        ) : (
                          <>
                            <Copy
                              size={24}
                              className="text-white group-hover/copy:scale-110 transition-transform"
                            />
                            <span>Copy Result</span>
                          </>
                        )}
                      </div>

                      {/* Shine effect */}
                      <div className="absolute inset-0 -skew-x-12 bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover/copy:opacity-100 group-hover/copy:animate-shine"></div>
                    </button>
                  </div>
                )}

                {/* Enhanced Result Stats */}
                {result && (
                  <div className="flex justify-center items-center gap-6 text-sm text-gray-500 pt-4 bg-gradient-to-r from-gray-50 to-white rounded-2xl p-4 border border-gray-100">
                    <span className="flex items-center gap-2 hover:scale-105 transition-transform">
                      <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></span>
                      <span className="font-medium">
                        {result.split(" ").length} words
                      </span>
                    </span>
                    <span className="flex items-center gap-2 hover:scale-105 transition-transform">
                      <span className="w-2 h-2 bg-blue-400 rounded-full animate-pulse delay-100"></span>
                      <span className="font-medium">
                        {result.length} characters
                      </span>
                    </span>
                    {metrics?.processingTime && (
                      <span className="flex items-center gap-2 hover:scale-105 transition-transform">
                        <span className="w-2 h-2 bg-purple-400 rounded-full animate-pulse delay-200"></span>
                        <span className="font-medium">
                          {metrics.processingTime}ms
                        </span>
                      </span>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TextInput;
