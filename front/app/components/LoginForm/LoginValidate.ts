import * as Yup from "yup";

export interface LoginFormValuesInterface {
    email: string;
    password: string;
}

export const loginInitialValues: LoginFormValuesInterface = {
    email: "",
    password: "",
}

export const loginValidationSchema = Yup.object({
email: Yup.string().required("Este campo es obligatorio")
.email(),
password: Yup.string()
.min(6,)
.required("Este campo es obligatorio")
})