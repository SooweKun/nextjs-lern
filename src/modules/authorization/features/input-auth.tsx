import {Input} from "@heroui/react";
import type { UseFormRegisterReturn } from "react-hook-form";

interface Props {
  label: string;
  placeholder: string;
  type: string;
  errorMessage?: string;
}

export default function InputAuth({label, placeholder, errorMessage, ...registerProps}: Props & UseFormRegisterReturn) {

  const isInvalid = !!errorMessage;

  return (
      <Input
        label={label}
        placeholder={placeholder}
        variant="flat"
        color={isInvalid ? "danger" : "default"}
        className="w-[300px] h-[50px]"
        classNames={{
          errorMessage: "hidden",
        }}
        {...registerProps}
      />
  );
}