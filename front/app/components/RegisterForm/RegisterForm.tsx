"use client"; 

import { useFormik } from "formik";
import { useRouter } from "next/navigation";
import { RegisterFormValuesInterface, registerInitialValues, registerValidationSchema } from "./RegisterValidator";
import { registerUser } from "@/services/user.service";

export default function RegisterForm() {
  const router = useRouter()

  const formik = useFormik<RegisterFormValuesInterface>({
    
    initialValues: registerInitialValues,
    validationSchema: registerValidationSchema,
    onSubmit: async (values, {resetForm}) => {
      const response = await registerUser (values)
      console.log("Resultado del registro", response);
      resetForm();
      router.push('/auth/login')

    },
  });

  return (
    <div className="bg-white rounded-2xl shadow-md p-10 w-[400px] flex flex-col">
      <h2 className="text-2xl font-semibold text-darkgreen mb-6 text-center">
        Crear Cuenta
      </h2>

      <form className="flex flex-col gap-5" onSubmit={formik.handleSubmit}>
        <div className="flex flex-col">
          <label htmlFor="email" className="text-gray-700 font-medium mb-2">
            Correo Electrónico
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formik.values.email}
            onChange={formik.handleChange}
            placeholder="tuemail@ejemplo.com"
            className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-darkgreen"
          />
          {formik.errors.email && <p className="text-red-500 text-sm mt-1">{formik.errors.email}</p>}
        </div>

        <div className="flex flex-col">
          <label htmlFor="password" className="text-gray-700 font-medium mb-2">
            Contraseña
          </label>
          <input
            type="password"
            id="password"
            name="password"
            value={formik.values.password}
            onChange={formik.handleChange}
            placeholder="••••••••"
            className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-darkgreen"
          />
          {formik.errors.password && <p className="text-red-500 text-sm mt-1">{formik.errors.password}</p>}
        </div>

        <div className="flex flex-col">
          <label htmlFor="confirmPassword" className="text-gray-700 font-medium mb-2">
            Confirmar Contraseña
          </label>
          <input
            type="password"
            id="confirmPassword"
            name="confirmPassword"
            value={formik.values.confirmPassword}
            onChange={formik.handleChange}
            placeholder="••••••••"
            className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-darkgreen"
          />
          {formik.errors.confirmPassword && (
            <p className="text-red-500 text-sm mt-1">{formik.errors.confirmPassword}</p>
          )}
        </div>

        <div className="flex flex-col">
          <label htmlFor="name" className="text-gray-700 font-medium mb-2">
            Nombre
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formik.values.name}
            onChange={formik.handleChange}
            placeholder="Tu nombre"
            className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-darkgreen"
          />
          {formik.errors.name && <p className="text-red-500 text-sm mt-1">{formik.errors.name}</p>}
        </div>

        <div className="flex flex-col">
          <label htmlFor="address" className="text-gray-700 font-medium mb-2">
            Dirección
          </label>
          <input
            type="text"
            id="address"
            name="address"
            value={formik.values.address}
            onChange={formik.handleChange}
            placeholder="Tu dirección"
            className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-darkgreen"
          />
          {formik.errors.address && <p className="text-red-500 text-sm mt-1">{formik.errors.address}</p>}
        </div>

        <div className="flex flex-col">
          <label htmlFor="phone" className="text-gray-700 font-medium mb-2">
            Teléfono
          </label>
          <input
            type="text"
            id="phone"
            name="phone"
            value={formik.values.phone}
            onChange={formik.handleChange}
            placeholder="+54 9 11 1234 5678"
            className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-darkgreen"
          />
          {formik.errors.phone && <p className="text-red-500 text-sm mt-1">{formik.errors.phone}</p>}
        </div>

        <button
          type="submit"
          className="bg-darkgreen text-white font-semibold py-3 rounded-xl mt-2 hover:bg-[#2f4736] transition"
        >
          Registrarse
        </button>
      </form>
    </div>
  );
}