"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useMutation } from "@tanstack/react-query";
import { useAuth } from "../../context/AuthContext";
import { useRouter } from "next/navigation";
import Input from "../../components/Input";
const loginSchema = z.object({
  email: z.string().email("ایمیل معتبر وارد کنید"),
  password: z.string().min(6, "رمز عبور را وارد کنید"),
});

type LoginInput = z.infer<typeof loginSchema>;
const loginApi = async (data: LoginInput): Promise<{ token: string }> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ token: "fake-jwt-token" });
    }, 1000);
  });
};

export default function LoginPage() {
  const { login } = useAuth();
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
  });
  const { mutate, isPending } = useMutation({
    mutationFn: loginApi,
    onSuccess: (data) => {
      login(data.token);
      router.push("/dashboard");
    },
    onError: (err: any) => alert(err),
  });

  const onSubmit = (data: LoginInput) => mutate(data);

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-white p-6 rounded shadow-md w-96"
      >
        <h1 className="text-2xl mb-4 text-center font-semibold">ورود</h1>

        <Input
          type="email"
          placeholder="ایمیل"
          {...register("email")}
          error={errors.email}
        />

        <Input
          type="password"
          placeholder="رمز عبور"
          {...register("password")}
          error={errors.password}
        />

        <button
          type="submit"
          className="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600"
        >
          {isPending ? "در حال ورود..." : "ورود"}
        </button>
      </form>
    </div>
  );
}
