import { useMutation } from "@tanstack/react-query"
import { type RegisterForm } from "@/modules/registrarion/shemas/registration.shema"
import axios from "axios"
import { useRouter } from "next/navigation"

export const useRegister = () => {
    const router = useRouter()

    return useMutation({
        mutationKey: ['register'],
        mutationFn: async (data: RegisterForm) => {
            const { data: dataRes } = await axios.post("http://localhost:3000/api/registration", data)

            return dataRes
        },
        onSuccess: (dataRes) => {
            console.log(dataRes);
            router.push("/home")
        }
    })
}