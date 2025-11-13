import LoginForm from "@/app/components/LoginForm/LoginForm";

export default function Login() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-[#f6f6f6] px-4">
      <div className="text-center mb-8">
        <h2 className="text-4xl text-darkgreen font-bold mb-2">Bienvenido.</h2>
        <h3 className="text-gray-600 text-lg">
          Inicia sesión en tu cuenta para continuar.
        </h3>
      </div>

      <LoginForm />
    </main>
  );
}
