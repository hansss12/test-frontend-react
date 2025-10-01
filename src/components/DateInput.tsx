import React, { forwardRef } from "react";
import SvgRecolor from "./SVGRecolor";
import { calendarIcon } from "@constant/icon";

type DateInputShowComponentProps = {
  id: string;
  placeholder: string;
  onClick: React.MouseEventHandler<HTMLElement> | undefined;
  ref: React.Ref<HTMLDivElement>;
  disable?: boolean
};

interface CustomDateInputProps extends React.HTMLProps<HTMLButtonElement> {
  value?: string;
  placeHolder: string
  disable?: boolean
}

const DateInputShowComponent: React.FC<DateInputShowComponentProps> = ({
  id,
  placeholder,
  onClick,
  ref,
  disable
}) => {
  const onClickHandler = (event: React.MouseEvent<HTMLElement>) => {
    onClick && onClick(event);
  };

  return (
    <div
      className={`${disable ? "" : "cursor-pointer"} flex flex-start w-full`}
      onClick={(e) => {
        if (!disable) {
          onClickHandler(e)
        }
      }}
      id={id}
      ref={ref}
    >
      <div className={`flex px-3 ${disable ? "bg-[#F0F0F0]" : "bg-white"} border-y border-l border-[#D9D9D9] rounded-l-lg justify-center items-center`}>
        <SvgRecolor color="#000000" svg={calendarIcon} height="24" width="24" />
      </div>
      <input
        type="text"
        value={placeholder}
        disabled={disable}
        className={`${disable ? "" : "cursor-pointer"} caret-white focus:outline-none border-y border-r w-full scale-y-95 rounded-r-lg ${disable ? "bg-[#F0F0F0]" : "bg-white"} border-[#D9D9D9] !pl-0 p-3`}
      />
    </div>
  );
};

const CustomDateInput = forwardRef<HTMLButtonElement, CustomDateInputProps>(
  ({ value, onClick, placeHolder, disable }, ref) => {
    return (
      <DateInputShowComponent
        id="date-picker"
        placeholder={value ? value : placeHolder}
        onClick={onClick}
        ref={ref as React.Ref<HTMLDivElement>}
        disable={disable}
      />
    )
  }

);

export default CustomDateInput