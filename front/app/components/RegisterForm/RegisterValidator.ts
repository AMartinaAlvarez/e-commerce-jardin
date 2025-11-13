import * as Yup from "yup";

export interface RegisterFormValuesInterface {
    name: string;
    email: string;
    password: string;
    confirmPassword: string;
    phone: string;
    address: string;
}

export const registerInitialValues: RegisterFormValuesInterface = {
    email: "",
    password: "",
    name: "",
    confirmPassword: "",
    phone:"",
    address:"",
}
export const registerValidationSchema = Yup.object({
name: Yup.string().required("Este campo es obligatorio"),
email: Yup.string().email("Debe ser un email valido.").required("Este campo es obligatorio."),
password: Yup.string().min(6).required(),
confirmPassword: Yup.string().oneOf([Yup.ref("password")],"Las contrasenas deben coincidir.").required(),
phone: Yup.string().required(),
address: Yup.string().required()
})