import ButtonReg from "@/modules/registrarion/features/button-reg";
import DateInputReg from "@/modules/registrarion/features/date-input-reg";
import InputReg from "@/modules/registrarion/features/input-reg";
import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, useForm } from 'react-hook-form';
import type { RegisterForm } from "./shemas/registration.shema";
import { RegisterFormShema } from "./shemas/registration.shema";
import { useRegister } from "./hooks/useRegister";

const Inputs  = [
    {   
        id: 1,
        label: "Email",
        placeholder: "Enter your email",
        type: "text",
        name: "email"
    },
    {
        id: 2,
        label: "Password",
        placeholder: "Enter your password",
        type: "password",
        name: "password"
    },
    {
        id: 3,
        label: "Name",
        placeholder: "Enter your name",
        type: "text",
        name: "name"
    },
] as const

export default function RegModule() {

    const { register, handleSubmit, formState: { errors }, control } = useForm<RegisterForm>({
        resolver: zodResolver(RegisterFormShema),
        mode: 'onChange',
        defaultValues: {
            email: '',
            password: '',
            name: '',
            date: null,
        },
    });

    const { mutate } = useRegister();

    const onSubmit = (data: RegisterForm) => {
        const formattedData = {
            ...data,
            date: data.date ? data.date.toString() : null
        };
        mutate(formattedData);
        console.log("Form data Register:", formattedData);
    };

    return (
        <form className="flex flex-col gap-5 w-full px-[85px] h-full justify-center" onSubmit={handleSubmit(onSubmit)} noValidate>
            {Inputs.map(({label, placeholder, type, id, name}) => (
                <div key={id}>
                    <InputReg
                        label={label}
                        placeholder={placeholder}
                        type={type}
                        {...register(name)}
                        errorMessage={errors[name]?.message as string | undefined}
                    />
                    {errors[name] && <span className="text-[#D0125B] text-[12px] pl-[4px]">{errors[name]?.message as string}</span>}
                </div>
            ))}
                <Controller
                    name="date"
                    control={control}
                    render={({ field }) => (
                        <div>
                            <DateInputReg {...field} />
                        </div>
                    )}
                />
            <div className="w-full justify-end flex">
                <ButtonReg />
            </div>
        </form>
    );
}