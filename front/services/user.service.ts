import { LoginFormValuesInterface } from "@/app/components/LoginForm/LoginValidate";
import { RegisterFormValuesInterface } from "@/app/components/RegisterForm/RegisterValidator";


const APIURL = process.env.NEXT_PUBLIC_API_URL;

export const registerUser = async (userData: RegisterFormValuesInterface) => {
  try {
     const response = await fetch(`${APIURL}/users/register`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(userData),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("Error del backend:", errorText);
      throw new Error("No pudimos registrarte con éxito");
    }

    return await response.json();
  } catch (error: any) {
    console.error("Error al registrar usuario:", error);
    throw error;
  }
};

export const loginUser = async (userData: LoginFormValuesInterface) => {
  try {
     const response = await fetch(`${APIURL}/users/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(userData),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("Error del backend:", errorText);
      throw new Error("No pudimos loguearte con éxito");
    }

    return await response.json();
  } catch (error: any) {
    console.error("Error al loguear usuario:", error);
    throw error;
  }
};