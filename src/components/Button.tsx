import React, { JSX } from "react";
import { SpinnerIcon } from "../assets/spinner";
type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  icon?: JSX.Element;
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
  loading?: boolean;
  loadingIcon?: JSX.Element;
  dropdown?: boolean;
};

const sizes = {
  xxs: {
    text: "h-[18px]",
    icon: "text-[16px]",
  },
  xs: {
    text: "h-8 min-w-8 max-w-12",
    icon: "text-[16px]",
  },
  sm: {
    text: "h-[32px]",
    icon: "text-[14px]",
  },
  md: {
    text: "h-[38px]",
    icon: "text-[20px]",
  },
  lg: {
    text: "h-[46px]",
    icon: "text-[20px]",
  },
};

const variants = {
  primary: {
    text: "bg-gradient-to-b from-[#FF4D8B] to-[#DA3063] text-white shadow-[0_2px_6px_0_rgba(218,48,99,0.25)] hover:from-[#ff4d84] hover:to-[#df4573] active:from-[#ae264f] active:to-[#ae264f] disabled:opacity-50 disabled:shadow-none active:shadow-none disabled:hover:from-[#FF4D8B] disabled:hover:to-[#DA3063]",
  },
  secondary: {
    text: "shadow-button bg-surface border-[0.5px] border-neutral-400 text-neutral-600 hover:bg-neutral-100 active:shadow-none disabled:text-neutral-400 disabled:opacity-50",
  },
  icon: {
    text: "shadow-button bg-white border-[0.5px] border-neutral-300 hover:bg-[#f5f5f5] active:bg-neutral-100 disabled:text-neutral-400 disabled:border-[0.5px] disabled:border-disabled disabled:bg-white disabled:opacity-50 active:shadow-none",
  },
  outline: {
    text: "shadow-button bg-surface border-[0.5px] border-rose-500 text-rose-500 hover:bg-rose-50 active:bg-rose-100  disabled:bg-surface disabled:border-[0.5px] disabled:border-rose-700 disabled:opacity-50 active:shadow-none",
  },
  dangerOutline: {
    text: "shadow-button text-dangerous-500 bg-surface border-[0.5px] border-dangerous-500 hover:bg-dangerous-100 active:bg-dangerous-500 active:text-white disabled:opacity-50 disabled:bg-white disabled:text-dangerous-500 active:shadow-none",
  },
  danger: {
    text: "shadow-button text-white bg-gradient-to-b from-danger-start to-danger-end hover:from-[#fe6464] hover:to-[#e24e4e] active:from-dangerous-600 active:to-dangerous-600 disabled:opacity-50 disabled:from-dangerous-500 disabled:to-dangerous-500 active:shadow-none",
  },
  success: {
    text: "shadow-button text-white bg-gradient-to-b from-success-start to-success-end hover:from-[#40f09b] hover:to-[#28c67a] active:from-success-600 active:to-success-600 disabled:opacity-50 disabled:from-success-start disabled:to-success-end active:shadow-none",
  },
  warn: {
    text: "shadow-button text-white bg-gradient-to-b from-warning-start to-warning-end hover:from-[#febd5b] hover:to-[#f4a52e] active:from-warning-600 active:to-warning-600 disabled:opacity-50 disabled:from-warning-start disabled:to-warning-end active:shadow-none",
  },
  blue: {
    text: "shadow-button bg-blue-500 text-white text-bold",
  },
  link: {
    text: "text-left text-blue-500 hover:text-blue-600 hover:underline active:text-blue-600 disabled:text-blue-500 disabled:no-underline shadow-none font-normal disabled:opacity-50",
  },
  iconSecondary: {
    text: "border-[1px] border-none text-white active:bg-[#0A0A0A40]/20 hover:bg-[#F5F5F526]/10 hover:text-white disabled:text-neutral-400 disabled:border-[0.5px] disabled:border-disabled disabled:bg-white disabled:opacity-50 active:shadow-none",
  },
  outlineIcon: {
    text: "bg-white text-rose-500 hover:shadow-button active:bg-rose-500 active:text-white disabled:text-neutral-400  disabled:border-disabled disabled:bg-white disabled:opacity-50 active:shadow-none",
  },
};

const paddingConfig = {
  xxs: {
    normal: "",
    icon: "",
  },
  xs: {
    normal: "p-2",
    icon: "p-2",
  },
  sm: {
    normal: "px-3 py-[6px]",
    icon: "py-[6px] pl-2 pr-3",
  },
  md: {
    normal: "py-2 px-4",
    icon: "py-2 pl-3 pr-4",
  },
  lg: {
    normal: "py-3 px-4",
    icon: "p-3 pr-4",
  },
};

export const Button = ({
  variant = "primary",
  size = "lg",
  ...props
}: ButtonProps) => {
  const applyGap = props.icon && props.children;
  const appliedVariant = variants[variant].text;
  const appliedSize = sizes[size];
  const appliedPadding = props.icon
    ? paddingConfig[size].icon
    : paddingConfig[size].normal;
  const gapText = applyGap ? "gap-[6px]" : "gap-0";
  return (
    <button
      type={props.type}
      id="button-component"
      {...props}
      disabled={props.disabled || props.loading}
      className={`
          ${props.className}
          ${appliedVariant} 
          ${appliedSize.text} 
          ${appliedPadding} 
          ${gapText} 
          whitespace-nowrap group rounded-lg font-bold disabled:shadow-none active:shadow-none flex items-center
        `}
    >
      <>
        {props.icon && (
          <div
            className={`flex items-center justify-center  ${appliedSize.icon}`}
          >
            {props.icon && !props.loading ? (
              props.icon
            ) : props.loadingIcon && props.loading ? (
              props.loadingIcon
            ) : (
              <SpinnerIcon className="animate-spin" />
            )}
          </div>
        )}
        {props.children}
        {props.dropdown && <i className={"uil uil-angle-down text-[18px]"}></i>}
      </>
    </button>
  );
};
