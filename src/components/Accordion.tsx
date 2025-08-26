import React, { useEffect, useState } from "react";
import { AccordionProps } from "../types";
import AccordionItem from "./AccordionItem";

const Accordion: React.FC<AccordionProps> = ({
  items,
  className = "",
  defaultOpenIndex = -1,
}) => {
  const [openIndex, setOpenIndex] = useState<number>(defaultOpenIndex);

  const handleToggle = (index: number) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  const handleKeyDown = (event: React.KeyboardEvent) => {
    const currentIndex = openIndex;

    switch (event.key) {
      case "ArrowDown":
        event.preventDefault();
        const nextIndex =
          currentIndex === items.length - 1 ? 0 : currentIndex + 1;
        setOpenIndex(nextIndex);
        break;

      case "ArrowUp":
        event.preventDefault();
        const prevIndex =
          currentIndex === 0 ? items.length - 1 : currentIndex - 1;
        setOpenIndex(prevIndex);
        break;

      case "Home":
        event.preventDefault();
        setOpenIndex(0);
        break;

      case "End":
        event.preventDefault();
        setOpenIndex(items.length - 1);
        break;
    }
  };

  useEffect(() => {
    const handleGlobalKeyDown = (event: KeyboardEvent) => {
      if (document.activeElement?.closest('[role="region"]')) {
        handleKeyDown(event as any);
      }
    };

    document.addEventListener("keydown", handleGlobalKeyDown);
    return () => document.removeEventListener("keydown", handleGlobalKeyDown);
  }, [openIndex, items.length]);

  return (
    <div
      className={`w-full max-w-5xl mx-auto ${className}`}
      role="tablist"
      aria-label="FAQ Accordion"
    >
      {items.map((item, index) => (
        <AccordionItem
          key={item.id}
          item={item}
          isOpen={openIndex === index}
          onToggle={() => handleToggle(index)}
          index={index}
        />
      ))}
    </div>
  );
};

export default Accordion;
