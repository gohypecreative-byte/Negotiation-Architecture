"use client";

import { Select } from "@base-ui/react/select";
import { Check, ChevronDown } from "lucide-react";

type Option = { value: string; label: string };

export function EnquirySelect({ id, name, options, value, defaultValue, onValueChange, placeholder, required, compact, ariaLabel, serialize }: {
  id: string;
  name: string;
  options: Option[];
  value?: string | null;
  defaultValue?: string;
  onValueChange?: (value: string | null) => void;
  placeholder?: string;
  required?: boolean;
  compact?: boolean;
  ariaLabel?: string;
  serialize?: (value: string) => string;
}) {
  return (
    <Select.Root name={name} items={options} value={value} defaultValue={defaultValue} onValueChange={onValueChange} required={required} itemToStringValue={serialize}>
      <Select.Trigger id={id} aria-label={ariaLabel} className={`enquiry-select-trigger ${compact ? "enquiry-select-compact" : ""}`}>
        <Select.Value placeholder={placeholder} className="min-w-0 truncate" />
        <Select.Icon className="enquiry-select-icon"><ChevronDown size={16} aria-hidden="true" /></Select.Icon>
      </Select.Trigger>
      <Select.Portal>
        <Select.Positioner sideOffset={8} align="start" alignItemWithTrigger={false} className="z-[100]">
          <Select.Popup className={`enquiry-select-popup ${compact ? "enquiry-select-country-popup" : ""}`}>
            <Select.List className="enquiry-select-list">
              {options.map((option) => (
                <Select.Item key={option.value} value={option.value} className="enquiry-select-option">
                  <Select.ItemText>{option.label}</Select.ItemText>
                  <Select.ItemIndicator className="shrink-0 text-[#A8741F]"><Check size={16} aria-hidden="true" /></Select.ItemIndicator>
                </Select.Item>
              ))}
            </Select.List>
          </Select.Popup>
        </Select.Positioner>
      </Select.Portal>
    </Select.Root>
  );
}
