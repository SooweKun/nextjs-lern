import ButtonAuth from "@/modules/authorization/features/button-auth";
import InputAuth from "@/modules/authorization/features/input-auth";
import { useForm } from 'react-hook-form';
import type { SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { type AuthForm, AuthFormShema } from "./shemas/authorization.shema";
import useAuth from "./hooks/useAuth";

const Inputs = [
    {
        id: 1,
        name: "email" as const,
        label: "Email",
        placeholder: "Введите ваш email",
        type: "text"
    },
    {
        id: 2,
        name: "password" as const,
        label: "Password",
        placeholder: "Введите ваш password",
        type: "password"
    },
]

export default function AuthModule() {
    
    const { register, handleSubmit, formState: { errors } } = useForm<AuthForm>({
        resolver: zodResolver(AuthFormShema),
        mode: 'onChange',
        defaultValues: {
            email: '',
            password: '',
        },
    });

    const { mutate } = useAuth()

    const onSubmit: SubmitHandler<AuthForm> = (data) => {
        console.log("Form data Auth:", data);
        mutate(data);
    };

    return (
        <form className="flex flex-col gap-5 w-full px-[85px] h-full justify-center" onSubmit={handleSubmit(onSubmit)} noValidate>
            {Inputs.map(({label, placeholder, type, id, name}) => (
                <div key={id}>
                    <InputAuth
                    label={label}
                    placeholder={placeholder}
                    type={type}
                    {...register(name)}
                    errorMessage={errors[name]?.message as string | undefined}
                 />
                 {errors[name] && <span className="text-[#D0125B] text-[12px] pl-[4px]">{errors[name]?.message as string}</span>}
                </div>
            ))}
            <div className="w-full justify-end flex">
                <ButtonAuth />
            </div>
        </form>
    );
}