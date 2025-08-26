import { ChevronDown } from "lucide-react";
import React, { useEffect, useRef, useState } from "react";
import { AccordionItemProps } from "../types";

const AccordionItem: React.FC<AccordionItemProps> = ({
  item,
  isOpen,
  onToggle,
}) => {
  const contentRef = useRef<HTMLDivElement>(null);
  const [contentHeight, setContentHeight] = useState(0);

  useEffect(() => {
    if (contentRef.current) {
      setContentHeight(contentRef.current.scrollHeight);
    }
  }, [item.content]);

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onToggle();
    }
  };

  return (
    <div className="border border-gray-200 rounded-lg mb-2 overflow-hidden transition-all duration-200 hover:shadow-md">
      <button
        className={`w-full px-6 py-4 text-left bg-black hover:bg-gray-50 hover:text-black focus:bg-gray-50 focus:outline-none focus:ring-inset transition-all duration-200 ${
          isOpen ? "bg-black border-b border-gray-900" : ""
        }`}
        onClick={onToggle}
        onKeyDown={handleKeyDown}
        aria-expanded={isOpen}
        aria-controls={`accordion-content-${item.id}`}
        id={`accordion-button-${item.id}`}
        tabIndex={0}
      >
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-gray-300 pr-4 hover:text-black">
            {item.title}
          </h3>
          <ChevronDown
            className={`h-5 w-5 transition-transform duration-300 flex-shrink-0 ${
              isOpen ? "transform rotate-180 text-black" : "text-black"
            }`}
          />
        </div>
      </button>

      <div
        className={`overflow-hidden transition-all duration-300 ease-in-out ${
          isOpen ? "opacity-100" : "opacity-0"
        }`}
        style={{
          height: isOpen ? `${contentHeight}px` : "0px",
        }}
        id={`accordion-content-${item.id}`}
        aria-labelledby={`accordion-button-${item.id}`}
        role="region"
      >
        <div
          ref={contentRef}
          className="px-6 py-4 bg-gray-50 text-gray-700 leading-relaxed"
        >
          {item.content}
        </div>
      </div>
    </div>
  );
};

export default AccordionItem;
