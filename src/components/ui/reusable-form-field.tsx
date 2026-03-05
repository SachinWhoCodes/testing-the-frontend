"use client";

import React from "react";
import { useController } from "react-hook-form";
import type {
  Control,
  FieldPath,
  FieldValues,
  RegisterOptions,
} from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Calendar } from "@/components/ui/calendar";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Info } from "lucide-react";
import { cn } from "@/lib/utils";

interface BaseFormFieldProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
> {
  name: TName;
  control: Control<TFieldValues>;
  label: string;
  placeholder?: string;
  description?: string | React.ReactNode;
  className?: string;
  required?: boolean;
  disabled?: boolean;
  inputClassName?: string;
  textareaClassName?: string;
  selectClassName?: string;
  rules?: RegisterOptions<TFieldValues, TName>;
}

interface InputFormFieldProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
> extends BaseFormFieldProps<TFieldValues, TName> {
  type?:
    | "text"
    | "email"
    | "password"
    | "number"
    | "tel"
    | "datetime-local"
    | "date";
  variant: "input";
}

interface TextareaFormFieldProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
> extends BaseFormFieldProps<TFieldValues, TName> {
  variant: "textarea";
  rows?: number;
}

interface SelectFormFieldProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
> extends BaseFormFieldProps<TFieldValues, TName> {
  variant: "select";
  options: readonly { value: string; label: string }[];
  onValueChange?: (value: string) => void;
}

type ReusableFormFieldProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
> =
  | InputFormFieldProps<TFieldValues, TName>
  | TextareaFormFieldProps<TFieldValues, TName>
  | SelectFormFieldProps<TFieldValues, TName>;

export const ReusableFormField = <
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
>(
  props: ReusableFormFieldProps<TFieldValues, TName>,
) => {
  const {
    name,
    control,
    label,
    placeholder,
    description,
    className,
    inputClassName,
    textareaClassName,
    selectClassName,
    disabled,
    required,
    rules,
  } = props;

  // Generate validation rules
  const validationRules: RegisterOptions<TFieldValues, TName> = { ...rules };

  if (required) {
    validationRules.required = `${label} is required`;
  }

  if (props.variant === "input" && props.type === "number") {
    validationRules.min = { value: 0, message: "Value must be positive" };
    if (name === "initialStake") {
      validationRules.min = {
        value: 100,
        message: "Minimum stake is 100 points",
      };
    }
  }

  const {
    field,
    fieldState: { error, invalid },
  } = useController({
    name,
    control,
    rules: validationRules,
  });

  const renderFormControl = () => {
    if (props.variant === "input") {
      if (props.type === "date") {
        return (
          <Calendar
            mode="single"
            selected={field.value ? new Date(field.value) : undefined}
            onSelect={(date) =>
              field?.onChange(date ? date?.toISOString() : "")
            }
            className="rounded-md border"
            captionLayout="dropdown"
            disabled={disabled}
          />
        );
      }
      if (props.type === "datetime-local") {
        return (
          <Input
            id={name}
            type="datetime-local"
            placeholder={placeholder}
            className={cn(
              "h-11 text-sm border-gray-300 rounded-md transition-all duration-200",
              invalid && "border-red-500 focus:border-red-500",
              inputClassName,
            )}
            disabled={disabled}
            {...field}
            value={field.value || ""}
            onChange={(e) => field.onChange(e.target.value)}
          />
        );
      }
      return (
        <Input
          id={name}
          type={props.type ?? "text"}
          placeholder={placeholder}
          className={cn(
            "h-11 text-sm border-gray-300 rounded-md transition-all duration-200",
            invalid && "border-red-500 focus:border-red-500",
            inputClassName,
          )}
          disabled={disabled}
          {...field}
          value={field.value || ""}
          onChange={(e) => {
            const value =
              props.type === "number"
                ? parseFloat(e.target.value) || 0
                : e.target.value;
            field.onChange(value);
          }}
        />
      );
    }

    if (props.variant === "textarea") {
      return (
        <Textarea
          id={name}
          placeholder={placeholder}
          rows={props.rows || 4}
          className={cn(
            "resize-none border-gray-300 rounded-md text-sm transition-all duration-200",
            invalid && "border-red-500 focus:border-red-500",
            textareaClassName,
          )}
          disabled={disabled}
          {...field}
          value={field.value || ""}
        />
      );
    }

    if (props.variant === "select") {
      return (
        <Select
          value={field.value || ""}
          onValueChange={(value) => {
            field.onChange(value);
            props.onValueChange?.(value);
          }}
          disabled={disabled}
        >
          <SelectTrigger
            className={cn(
              "h-11! w-full text-sm border-gray-300 rounded-md transition-all duration-200",
              invalid && "border-red-500 focus:border-red-500",
              !field.value && "text-gray-400",
              selectClassName,
            )}
          >
            <SelectValue placeholder={placeholder} />
          </SelectTrigger>
          <SelectContent>
            {props.options.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      );
    }

    return null;
  };

  return (
    <div className={cn("", className)}>
      <label
        className={cn(
          "block text-sm font-medium transition-colors duration-200 mb-1",
          invalid ? "text-red-500" : "text-black",
        )}
        htmlFor={name as string}
      >
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </label>

      {renderFormControl()}

      {description && (
        <div className="text-xs text-black/90 mt-0.5">{description}</div>
      )}

      {error && (
        <div className="flex items-center gap-1 text-xs text-red-500 mt-0.5">
          <Info className="size-3 shrink-0" />
          <span>{error.message}</span>
        </div>
      )}
    </div>
  );
};
