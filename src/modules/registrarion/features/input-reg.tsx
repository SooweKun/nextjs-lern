import {Input} from "@heroui/react";

interface Props {
  label: string;
  placeholder: string;
  type: string;
  errorMessage?: string;
}

export default function InputReg({label, placeholder, type, errorMessage, ...registerProps}: Props) {

  const isInvalid = !!errorMessage;

  return (
      <Input
        label={label}
        placeholder={placeholder}
        type={type}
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