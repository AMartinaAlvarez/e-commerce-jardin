"use client";

import { useFormik } from "formik";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  LoginFormValuesInterface,
  loginInitialValues,
  loginValidationSchema,
} from "./LoginValidate";
import { loginUser } from "@/services/user.service";
import { useAuth } from "@/context/AuthContext";

export default function LoginForm() {
  const { setDataUser } = useAuth();
  const router = useRouter();

  const formik = useFormik<LoginFormValuesInterface>({
    initialValues: loginInitialValues,
    validationSchema: loginValidationSchema,
    onSubmit: async (values) => {
      const response = await loginUser(values);
      setDataUser(response);
      console.log("Estos son mis inputs", response);
      router.push("/home");
    },
  });

  return (
    <div className="bg-white rounded-2xl shadow-md p-10 w-[380px] flex flex-col items-center">
      <h2 className="text-2xl font-semibold text-darkgreen mb-6 text-center">
        Iniciar Sesión
      </h2>

      <form className="flex flex-col gap-5 w-full" onSubmit={formik.handleSubmit}>
        <div className="flex flex-col">
          <label
            htmlFor="email"
            className="text-gray-700 font-medium mb-2"
          >
            Correo Electrónico
          </label>
          <input
            id="email"
            type="email"
            value={formik.values.email}
            onChange={formik.handleChange}
            placeholder="tuemail@ejemplo.com"
            className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-darkgreen"
          />
          {formik.errors.email && (
            <p className="text-sm text-red-500 mt-1">{formik.errors.email}</p>
          )}
        </div>

        <div className="flex flex-col">
          <label
            htmlFor="password"
            className="text-gray-700 font-medium mb-2"
          >
            Contraseña
          </label>
          <input
            id="password"
            type="password"
            value={formik.values.password}
            onChange={formik.handleChange}
            placeholder="••••••••"
            className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-darkgreen"
          />
          {formik.errors.password && (
            <p className="text-sm text-red-500 mt-1">{formik.errors.password}</p>
          )}
        </div>

        <button
          type="submit"
          className="bg-darkgreen text-white font-semibold py-3 rounded-xl mt-2 hover:bg-[#2f4736] transition"
        >
          Iniciar Sesión
        </button>
      </form>

      <p className="text-gray-600 text-sm mt-6">
        ¿No tenés cuenta?{" "}
        <Link
          href="/auth/register"
          className="text-darkgreen font-semibold hover:underline"
        >
          Registrate
        </Link>
      </p>
    </div>
  );
}
