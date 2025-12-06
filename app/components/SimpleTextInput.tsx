"use client";

import { useState } from "react";
import {
  Check,
  Copy,
  Loader,
  Clipboard,
  Bot,
  Sparkles,
  CheckCircle,
  FileText,
  Zap,
} from "lucide-react";

/**
 * Props interface for the SimpleTextInput component
 */
interface SimpleTextInputProps {
  placeholder?: string;
  onSubmit?: (text: string) => void;
  buttonText?: string;
  className?: string;
  result?: string;
  isLoading?: boolean;
  confidence?: number;
  error?: string;
}

/**
 * Simple, clean TextInput component that matches competitor design
 */
const SimpleTextInput = ({
  placeholder = "Paste your text here...",
  onSubmit,
  buttonText = "Humanize",
  className = "",
  result,
  isLoading = false,
  confidence,
  error,
}: SimpleTextInputProps) => {
  const [inputText, setInputText] = useState("");
  const [copySuccess, setCopySuccess] = useState(false);

  /**
   * Handle copying result to clipboard
   */
  const handleCopyResult = async () => {
    if (result) {
      try {
        await navigator.clipboard.writeText(result);
        setCopySuccess(true);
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
    setInputText(e.target.value);
  };

  /**
   * Handle paste from clipboard
   */
  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      setInputText(text);
    } catch (err) {
      console.error("Failed to read clipboard contents: ", err);
    }
  };

  const wordCount = inputText.trim() ? inputText.trim().split(/\s+/).length : 0;

  return (
    <div className={`w-full max-w-6xl mx-auto ${className}`}>
      <div
        className={`grid grid-cols-1 gap-6 ${result ? "lg:grid-cols-2" : ""}`}
      >
        {/* Enhanced Input Section */}
        <div className="relative group w-full">
          {/* Subtle animated border */}
          <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-400 via-blue-500 to-blue-600 rounded-2xl opacity-20 group-hover:opacity-30 transition-opacity duration-300 blur-sm"></div>

          <div className="relative bg-white rounded-2xl border border-gray-200 shadow-lg hover:shadow-xl transition-all duration-300 p-6">
            <div className="space-y-4">
              {/* Enhanced Header */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <h3 className="text-lg font-semibold text-gray-900 font-lora">
                    Your Text
                  </h3>
                </div>
                <button
                  onClick={handlePaste}
                  className="px-3 py-1.5 text-sm text-blue-600 hover:text-white hover:bg-blue-600 border border-blue-200 hover:border-blue-600 rounded-lg font-medium transition-all duration-200 flex items-center gap-2"
                >
                  <Clipboard size={14} />
                  Paste Text
                </button>
              </div>

              {/* Enhanced Textarea */}
              <div className="relative">
                <textarea
                  value={inputText}
                  onChange={handleTextChange}
                  className="w-full h-72 p-4 border-2 border-gray-200 rounded-xl resize-none focus:outline-none focus:border-blue-400 focus:ring-4 focus:ring-blue-100 text-gray-700 text-base leading-relaxed bg-gradient-to-br from-gray-50/30 to-white transition-all duration-300 hover:border-gray-300 font-lora"
                  placeholder={placeholder}
                />

                {/* Character indicator */}
                {inputText && (
                  <div className="absolute bottom-4 right-4 px-2 py-1 bg-white/90 backdrop-blur-sm border border-gray-200 rounded-md text-xs text-gray-500">
                    {inputText.length} chars
                  </div>
                )}
              </div>

              {/* Enhanced Footer */}
              <div className="flex items-center justify-between pt-2">
                <div className="flex items-center gap-4 text-sm text-gray-500">
                  {wordCount > 0 && (
                    <>
                      <span className="flex items-center gap-1">
                        <FileText size={14} className="text-blue-500" />
                        {wordCount} words
                      </span>
                      <span className="flex items-center gap-1">
                        <Zap size={14} className="text-green-500" />
                        Ready to humanize
                      </span>
                    </>
                  )}
                </div>

                <button
                  onClick={handleSubmit}
                  disabled={!inputText.trim() || isLoading}
                  className="px-6 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 shadow-md hover:shadow-lg transition-all duration-200 font-inter"
                >
                  {isLoading ? (
                    <>
                      <Loader size={16} className="animate-spin" />
                      <span>Processing...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles size={16} />
                      <span>{buttonText}</span>
                    </>
                  )}
                </button>
              </div>

              {/* Enhanced Error Display */}
              {error && (
                <div className="bg-gradient-to-r from-red-50 to-pink-50 border border-red-200 rounded-xl p-4">
                  <div className="flex items-center gap-2">
                    <div className="w-5 h-5 bg-red-100 rounded-full flex items-center justify-center">
                      <span className="text-red-600 text-xs">!</span>
                    </div>
                    <p className="text-sm text-red-600 font-medium">{error}</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Enhanced Result Section */}
        {result && (
          <div className="relative group animate-in slide-in-from-right duration-500 w-full">
            {/* Subtle animated border */}
            <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-400 via-blue-500 to-blue-600 rounded-2xl opacity-20 group-hover:opacity-30 transition-opacity duration-300 blur-sm"></div>

            <div className="relative bg-white rounded-2xl border border-gray-200 shadow-lg hover:shadow-xl transition-all duration-300 p-6">
              <div className="space-y-4">
                {/* Enhanced Header */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <h3 className="text-lg font-semibold text-gray-900 font-lora">
                      Result
                    </h3>
                  </div>
                  {confidence && (
                    <div className="flex items-center gap-2">
                      <CheckCircle size={16} className="text-green-500" />
                      <span className="text-sm text-blue-600 font-semibold">
                        {confidence}% human written
                      </span>
                    </div>
                  )}
                </div>

                {/* Enhanced Result Display */}
                <div className="relative">
                  <div className="absolute -inset-1 bg-gradient-to-r from-blue-100 via-purple-100 to-pink-100 rounded-xl opacity-30 blur-sm"></div>
                  <div className="relative w-full h-72 p-4 border-2 border-gray-200 rounded-xl bg-gradient-to-br from-gray-50/50 to-white text-gray-700 text-base leading-relaxed overflow-y-auto whitespace-pre-wrap shadow-inner font-lora">
                    {result}
                  </div>
                </div>

                {/* Enhanced Footer */}
                <div className="flex items-center justify-between pt-2">
                  <div className="flex items-center gap-4 text-sm text-gray-500">
                    <span className="flex items-center gap-1">
                      <FileText size={14} className="text-blue-500" />
                      {result.split(" ").length} words
                    </span>
                    <span className="flex items-center gap-1">
                      <CheckCircle size={14} className="text-green-500" />
                      Humanized
                    </span>
                  </div>

                  <button
                    onClick={handleCopyResult}
                    className="px-6 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 flex items-center gap-2 shadow-md hover:shadow-lg transition-all duration-200 font-inter"
                  >
                    {copySuccess ? (
                      <>
                        <Check size={16} className="animate-bounce" />
                        <span>Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy size={16} />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SimpleTextInput;
