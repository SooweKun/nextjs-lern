import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import { type AuthForm } from "@/modules/authorization/shemas/authorization.shema";
import { useRouter } from "next/navigation";

export default function useAuth() {
    const router = useRouter()

    return useMutation({
        mutationKey: ['auth'],
        mutationFn: async (data: AuthForm) => {
            const { data: dataRes } = await axios.post("http://localhost:3000/api/authorization", data)

            return dataRes
        },
        onSuccess: (dataRes) => {
            console.log(dataRes);
            router.push("/home")
        }
    })
}