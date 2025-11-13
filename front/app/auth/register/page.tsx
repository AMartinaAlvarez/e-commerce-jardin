import RegisterForm from "@/app/components/RegisterForm/RegisterForm";


export default function Register(){
    return (
        <div className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-b from-[#f5f8f3] to-[#e9f0ea] px-4 py-10">
            <div className="max-w-md w-full text-center mb-8">
                <h1 className="text-4xl font-semibold text-darkgreen mb-3">
                    Bienvenida/o 
                </h1>
                <p className="text-gray-600 text-lg">
                    Creá tu cuenta para comenzar a disfrutar de nuestra tienda de jardinería.
                </p>
            </div>

            <RegisterForm />
        </div>
    )
}