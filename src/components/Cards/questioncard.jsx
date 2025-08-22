import React, { useEffect, useRef, useState } from "react";
import { LuChevronDown, LuPin, LuPinOff, LuSparkles } from "react-icons/lu";
import AIResponsePreview from "@/pages/prep/components/airesponse";

const QuestionCard = ({
  question,
  answer,
  onLearnMore,
  isPinned,
  onTogglePin,
  isPinning = false,
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [height, setHeight] = useState(0);
  const contentRef = useRef(null);

  useEffect(() => {
    if (isExpanded) {
      const contentHeight = contentRef.current.scrollHeight;
      setHeight(contentHeight + 10);
    } else {
      setHeight(0);
    }
  }, [isExpanded]);

  const toggleExpand = () => {
    setIsExpanded(!isExpanded);
  };

  return (
    <div
      className={` question-card group relative bg-white border-2 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-500 mb-6 overflow-hidden animate-fade-in ${
        isPinned
          ? "border-amber-primary animate-glow"
          : "border-gray-100 hover:border-amber-primary/30"
      }`}
    >
      {isPinned && (
        <div className="absolute top-0 right-0 w-0 h-0 border-l-[30px] border-l-transparent border-t-[30px] border-t-amber-primary">
          <LuPin className="absolute -top-6 -right-1 w-3 h-3 text-white transform rotate-45" />
        </div>
      )}

      <div className="flex flex-col max-[480px]:items-start sm:flex-row sm:items-start sm:justify-between py-3 px-[10px]">
        <div className="flex-1 min-w-0 pr-2">
          <div className="flex items-start gap-4 max-[480px]:gap-[10px]">
            <span className="flex-shrink-0 w-10 h-10 max-[480px]:w-8 max-[480px]:h-8 bg-gradient-to-br from-amber-primary to-amber-secondary rounded-xl flex items-center justify-center shadow-lg text-grey-500 font-bold max-[480px]:font-semibold text-lg max-[480px]:text-sm transform transition-transform group-hover:scale-110">
              Q
            </span>
            <h3
              className="text-[16px] max-[480px]:text-[14px] font-semibold text-gray-800 leading-relaxed cursor-pointer hover:text-amber-primary transition-all duration-200 transform hover:translate-x-1 flex-1"
              onClick={toggleExpand}
            >
              {question}
            </h3>
          </div>
        </div>

        <div className="flex max-[480px]:mt-3 sm:mt-0 items-center gap-3 ml-[10px] max-[480px]:ml-0 max-[480px]:w-full max-[480px]:justify-start sm:justify-end">
          <div
            className={`flex items-center gap-2 transition-all duration-300 max-[480px]:w-full max-[480px]:justify-start flex-wrap ${
              isExpanded
                ? "opacity-100 translate-x-0"
                : "opacity-0 md:opacity-0 md:group-hover:opacity-100 translate-x-4 md:group-hover:translate-x-0"
            }`}
          >
            <button
              className="p-2.5 rounded-xl bg-gray-100 hover:bg-amber-50 text-gray-600 hover:text-amber-primary transition-all duration-200 hover:scale-110 hover:shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
              onClick={onTogglePin}
              disabled={isPinning}
            >
              {isPinning ? (
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-amber-500"></div>
              ) : isPinned ? (
                <LuPinOff className="w-3 h-3" />
              ) : (
                <LuPin className="w-3 h-3" />
              )}
            </button>

            <button
              className="flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-amber-primary to-amber-secondary hover:from-amber-secondary hover:to-amber-primary text-black rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-105 text-sm font-semibold max-[480px]:flex-1 max-[480px]:justify-center"
              onClick={() => {
                setIsExpanded(true);
                onLearnMore();
              }}
            >
              <LuSparkles className="w-4 h-4" />
              <span className="inline">Learn More</span>
            </button>
          </div>

          <button
            className="p-2.5 rounded-xl bg-gray-50 hover:bg-amber-50 text-gray-700 hover:text-amber-primary transition-all duration-200 hover:scale-110 hover:shadow-md"
            onClick={toggleExpand}
          >
            <LuChevronDown
              size={20}
              className={`transform transition-transform duration-300 ${
                isExpanded ? "rotate-180" : ""
              }`}
            />
          </button>
        </div>
      </div>

      <div
        className="overflow-hidden transition-all duration-500 ease-out max-[480px]:border-t max-[480px]:border-t-gray-300/30  "
        style={{ maxHeight: `${height}px` }}
      >
        <div
          ref={contentRef}
          className="px-6 max-[480px]:px-3 pb-6 animate-scale-in"
        >
          <div className="flex items-center gap-4 mb-5 mt-2">
            <div className="w-10 h-10 max-[480px]:w-8 max-[480px]:h-8 bg-gradient-to-br from-amber-secondary to-amber-primary rounded-xl flex items-center justify-center shadow-md">
              <span className="text-grey-500 font-bold text-lg max-[480px]:text-sm max-[480px]:font-semibold">
                A
              </span>
            </div>
            <div className="flex-1 h-px bg-gradient-to-r from-amber-primary/30 via-amber-primary/60 to-transparent"></div>
          </div>

          <div className="ml-14 max-[480px]:ml-6 bg-gradient-to-br from-amber-50/50 to-white border border-amber-100 rounded-xl p-5 shadow-sm">
            <div className="text-gray-700 leading-relaxed">
              {answer ? (
                <div className="prose prose-sm max-w-none">
                  <AIResponsePreview content={answer} />
                </div>
              ) : (
                <div className="text-gray-500 italic flex items-center gap-2">
                  <LuSparkles className="w-4 h-4 text-amber-primary" />
                  Click "Learn More" to generate a detailed answer for this
                  question.
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuestionCard;
