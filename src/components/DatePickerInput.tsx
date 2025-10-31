import { DateInput3 } from "@blueprintjs/datetime2";
import { forwardRef, JSX, useState, useRef, useEffect } from "react";
import {
  Control,
  Controller,
  DeepRequired,
  FieldError,
  FieldErrorsImpl,
  UseFormRegisterReturn,
} from "react-hook-form";
import { useFieldErrorsStore } from "../stores/field-errors";
import clsx from "clsx";
import { format, parse } from "date-fns";

interface Props {
  icon?: JSX.Element;
  label: string;
  registration?: UseFormRegisterReturn;
  error?: FieldError;
  inputProps?: any;
  clearField?: boolean;
  control: Control<unknown>;
  name: string | never;
  required?: boolean;
  defaultValue?: any;
  onChangeFunction?: (e) => void;
  maxDate?: any;
  minDate?: any;
  disabled?: boolean;
  small?: boolean;
  onClear?: () => void;
  popoverOffset?: [number, number];
}

export const DatePickerInput = forwardRef(
  (
    {
      icon,
      label,
      registration,
      error,
      inputProps,
      clearField,
      control,
      name,
      required,
      defaultValue,
      onChangeFunction,
      maxDate,
      minDate,
      disabled,
      small,
      onClear,
      popoverOffset,
    }: Props,
    ref: any
  ) => {
    const [invalidDate, setInvalidDate] = useState(false);
    const [showCalendar, setShowCalendar] = useState(false);
    const [inputWidth, setInputWidth] = useState(0);
    const inputContainerRef = useRef<HTMLDivElement | null>(null);
    const dateFnsFormat = "dd/MM/yyyy";

    useEffect(() => {
      const updateWidth = () => {
        if (inputContainerRef.current) {
          setInputWidth(inputContainerRef.current.offsetWidth + 10);
        }
      };

      updateWidth();
      window.addEventListener('resize', updateWidth);
      return () => window.removeEventListener('resize', updateWidth);
    }, []);

    const finalOffset = popoverOffset || [inputWidth || 250, -46];

    const fieldValidation = useFieldErrorsStore((state) => state.field);
    const fieldValidationMessages = [
      fieldValidation[name ? name : registration?.name]?.message,
      error?.message,
    ];

    const hasError = fieldValidationMessages.some((item) => item !== undefined);

    const styles = {
      input: `text-p-md border rounded block pb-[10px] h-[46px] w-full disabled:bg-light-gray-100 `,
      icon: `absolute bg-light-gray-100 h-[44px] w-[38px] top-[1px] left-[1px] rounded-l-lg rounded-r-none  ${
        hasError ? "text-dangerous-700" : "text-label"
      }`,
      label: "absolute text-label text-sm",
      error: "border-dangerous-700 text-dangerous-700",
      clear:
        "absolute top-[8px] right-[8px] cursor-pointer text-label text-[22px]",
    };

    const input = name ? document?.getElementById(name) : null;

    return (
      <div>
        <Controller
          control={control}
          name={name as never}
          render={({ field }) => {
            return (
              <div 
                id="group-input-calendar" 
                className="relative" 
                ref={(node) => {
                  inputContainerRef.current = node;
                  if (typeof ref === 'function') {
                    ref(node);
                  } else if (ref) {
                    ref.current = node;
                  }
                }}
                style={{
                  ["--popover-offset-x" as any]: `${finalOffset[0]}px`,
                  ["--popover-offset-y" as any]: `${-100}px`,
                }}
              >
                {icon && (
                  <div
                    id="icon"
                    className={clsx(
                      styles.icon,
                      "flex justify-center items-center text-[20px] bg-gray-100"
                    )}
                  >
                    {icon}
                  </div>
                )}
                <DateInput3
                  outOfRangeMessage="Data não permitida"
                  invalidDateMessage="Data inválida"
                  onError={() => setInvalidDate(true)}
                  defaultValue={field.value}
                  inputProps={{
                    className: styles.input,
                    style: { height: "46px" },
                  }}
                  popoverProps={{
                    placement: "bottom",
                    usePortal: false,
                    minimal: true,
                    popoverClassName: "date-picker-popover",
                  }}
                  disabled={disabled}
                  onChange={(e, isUserChange) => {
                    if (isUserChange) {
                      field.onChange(e);
                      setShowCalendar(false);
                      if (onChangeFunction) {
                        onChangeFunction(e);
                      }
                      setInvalidDate(false);
                    }
                  }}
                  value={field.value}
                  locale="pt"
                  highlightCurrentDay={true}
                  formatDate={(value) => format(value, dateFnsFormat)}
                  parseDate={(value) => parse(value, dateFnsFormat, new Date())}
                  maxDate={maxDate}
                  minDate={minDate}
                />
                <label
                  className={clsx(
                    "pointer-events-none ",
                    styles.label,
                    `
                    ${
                      (field.value && field.value[0] !== null) || invalidDate
                        ? " scale-75 -translate-y-3 "
                        : ""
                    }
                    ${icon ? "left-[3rem]" : "left-2.5"}`
                  )}
                  style={{ top: "13px" }}
                >
                  {label}
                  {required && label && (
                    <strong className="text-dangerous-700 ml-1">*</strong>
                  )}
                </label>
                {clearField &&
                  field?.value &&
                  field?.value !== "" &&
                  !disabled && (
                    <i
                      className={clsx(
                        {
                          [styles.clear]: true,
                        },
                        "uil uil-times clear-icon"
                      )}
                      onClick={() => {
                        if (input) {
                          input?.focus();
                        }
                        if (onClear) {
                          onClear();
                        }
                      }}
                    ></i>
                  )}
              </div>
            );
          }}
        />
        {fieldValidationMessages.map((message, index) => (
          <div
            key={index}
            className="absolute text-dangerous-700 text-xs mt-[2px] ml-1"
            role="alert"
            aria-label={message}
          >
            {message}
          </div>
        ))}
      </div>
    );
  }
);
