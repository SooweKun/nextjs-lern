import {DateInput} from "@heroui/react";
import {CalendarDate} from "@internationalized/date";

export default function DateInputReg({...props}) {
  
  return (  
  <div className="flex w-full flex-wrap md:flex-nowrap gap-4">
    <DateInput
      variant="flat"
      color="default"
      className="w-[300px]"
      label={"Birth date"}
      placeholderValue={new CalendarDate(1995, 11, 6)}
      classNames={{
        helperWrapper: "text-[9px]",
        inputWrapper: "h-[50px]"
      }}
      {...props}
    />
  </div>
  );
}
