import { useState, useRef, useEffect } from "react";
import { ChevronDown, Check } from "lucide-react";
import { cn } from "@/shared/lib/cn";

type DropdownOption = {
  value: string;
  label: string;
};

type DropdownProps = {
  value: string;
  onChange: (nextValue: string) => void;
  options: DropdownOption[];
  placeholder?: string;
  className?: string;
};

export const Dropdown = ({
  value: selectedValue,
  onChange: notifySelectedValue,
  options: optionList,
  placeholder = "Выбрать...",
  className: rootClassName,
}: DropdownProps) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRootElementRef = useRef<HTMLDivElement>(null);
  const selectedOption = optionList.find(
    (optionEntry) => optionEntry.value === selectedValue,
  );

  useEffect(() => {
    const handleDocumentMouseDown = (mouseEvent: MouseEvent) => {
      if (
        dropdownRootElementRef.current &&
        !dropdownRootElementRef.current.contains(mouseEvent.target as Node)
      ) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleDocumentMouseDown);
    return () =>
      document.removeEventListener("mousedown", handleDocumentMouseDown);
  }, []);

  return (
    <div ref={dropdownRootElementRef} className={cn("relative", rootClassName)}>
      <button
        type="button"
        onClick={() => setIsDropdownOpen(!isDropdownOpen)}
        className={cn(
          "flex items-center justify-between gap-2 w-full px-3 py-2 text-sm rounded-md border bg-white dark:bg-neutral-900 text-left transition-colors",
          "border-neutral-200 dark:border-neutral-700",
          isDropdownOpen &&
            "ring-2 ring-indigo-500/20 border-indigo-400 dark:border-indigo-500",
          selectedOption
            ? "text-neutral-900 dark:text-neutral-100"
            : "text-neutral-400 dark:text-neutral-500",
        )}
      >
        <span className="truncate">
          {selectedOption ? selectedOption.label : placeholder}
        </span>
        <ChevronDown
          className={cn(
            "h-3.5 w-3.5 text-neutral-400 shrink-0 transition-transform",
            isDropdownOpen && "rotate-180",
          )}
        />
      </button>

      {isDropdownOpen && (
        <div className="absolute z-50 mt-1 w-full min-w-[140px] py-1 rounded-md border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-900 overflow-hidden">
          {optionList.map((optionEntry) => (
            <button
              key={optionEntry.value}
              type="button"
              onClick={() => {
                notifySelectedValue(optionEntry.value);
                setIsDropdownOpen(false);
              }}
              className={cn(
                "flex items-center justify-between w-full px-3 py-1.5 text-sm text-left transition-colors",
                optionEntry.value === selectedValue
                  ? "bg-indigo-50 dark:bg-indigo-950/30 text-indigo-700 dark:text-indigo-400"
                  : "text-neutral-600 dark:text-neutral-400 hover:bg-neutral-50 dark:hover:bg-neutral-800",
              )}
            >
              <span>{optionEntry.label}</span>
              {optionEntry.value === selectedValue && (
                <Check className="h-3.5 w-3.5 text-indigo-500" />
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
