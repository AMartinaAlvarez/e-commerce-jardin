"use client";

import { useState, useEffect } from "react";
import { createOrder } from "@/services/orders.service";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { useCart } from "@/context/CartContext";

export default function CartPage() {
  const router = useRouter();
  const { dataUser } = useAuth();
  const {
    cartItems,
    getTotal,
    removedFromCart,
    clearCart,
    getItemsCount,
    getIdItems,
  } = useCart();

  const total = getTotal();
  const itemsCount = getItemsCount();

  const [alertInfo, setAlertInfo] = useState<{
    type: "info" | "success" | "error";
    title: string;
    description: string;
  } | null>(null);

  const handleCheckOut = async () => {
    if (!dataUser?.token) {
      setAlertInfo({
        type: "error",
        title: "Error en la sesión",
        description: "Por favor, inicia sesión nuevamente.",
      });
      return;
    }

    if (cartItems.length === 0) {
      setAlertInfo({
        type: "info",
        title: "Carrito vacío",
        description: "Agrega productos antes de finalizar la compra.",
      });
      return;
    }

    try {
      await createOrder(getIdItems(), dataUser.token);
      setAlertInfo({
        type: "success",
        title: "Orden creada exitosamente",
        description: "Tu compra fue registrada correctamente.",
      });
      clearCart();
      router.push("/dashboard");
    } catch (error: any) {
      console.error("Error completo al crear la orden:", error);
      let errorMessage =
        "Error al crear la orden. Por favor, intente nuevamente.";

      if (error.message?.includes("400")) {
        errorMessage =
          "Error en los datos enviados. Verifique los productos seleccionados.";
      } else if (error.message?.includes("401")) {
        errorMessage =
          "Su sesión ha expirado. Por favor, inicie sesión nuevamente.";
      } else if (
        error.message?.includes("network") ||
        error.message?.includes("fetch")
      ) {
        errorMessage = "Error de conexión. Verifique su conexión a internet.";
      }

      setAlertInfo({
        type: "error",
        title: "Error en la compra",
        description: errorMessage,
      });
    }
  };

  const handleGoHome = () => {
    router.push("/");
  };

  // Hace que la alerta desaparezca sola después de 4 segundos
  useEffect(() => {
    if (alertInfo) {
      const timer = setTimeout(() => setAlertInfo(null), 4000);
      return () => clearTimeout(timer);
    }
  }, [alertInfo]);

  const CustomAlert = ({
    type,
    title,
    description,
  }: {
    type: "info" | "success" | "error";
    title: string;
    description: string;
  }) => {
    const colorMap = {
      info: "bg-blue-50 border-blue-400 text-blue-700",
      success: "bg-green-50 border-green-400 text-green-700",
      error: "bg-red-50 border-red-400 text-red-700",
    };

    const iconMap = {
      info: "border-blue-600",
      success: "border-green-600",
      error: "border-red-600",
    };

    return (
      <div
        className={`fixed top-6 left-1/2 transform -translate-x-1/2 z-50 px-6 py-4 rounded-xl shadow-lg border ${colorMap[type]} animate-fade-in`}
      >
        <div className="flex items-start gap-3">
          <div
            className={`w-3 h-3 rounded-full border-4 mt-1 ${iconMap[type]}`}
          ></div>
          <div>
            <h4 className="font-semibold text-lg">{title}</h4>
            <p className="text-sm opacity-90">{description}</p>
          </div>
        </div>
      </div>
    );
  };

  return (
    <main className="min-h-screen bg-gray-50 py-12 px-6 md:px-16">
      {alertInfo && (
        <CustomAlert
          type={alertInfo.type}
          title={alertInfo.title}
          description={alertInfo.description}
        />
      )}

      <section className="max-w-5xl mx-auto bg-white rounded-2xl shadow-md p-8">
        <h1 className="text-3xl font-bold text-darkgreen mb-8">
          Tu carrito de compras
        </h1>

        {cartItems.length === 0 ? (
          <div className="text-center text-gray-600 py-16 border border-dashed border-gray-200 rounded-xl">
            <p className="text-lg mb-6">Tu carrito está vacío por ahora.</p>
            <button
              onClick={handleGoHome}
              className="px-6 py-3 bg-darkgreen text-white font-semibold rounded-lg hover:bg-green-700 transition"
            >
              Volver al inicio
            </button>
          </div>
        ) : (
          <>
            <div className="flex flex-col gap-6 mt-6">
              {cartItems.map((product) => (
                <div
                  key={product.id}
                  className="flex flex-col md:flex-row items-center justify-between border border-gray-200 rounded-xl p-4 shadow-sm hover:shadow-md transition"
                >
                  <div className="flex items-center gap-4">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-24 h-24 object-cover rounded-lg"
                    />
                    <div>
                      <h2 className="text-lg font-semibold text-gray-800">
                        {product.name}
                      </h2>
                      <p className="text-sm text-gray-500 mt-1">
                        {product.description}
                      </p>
                      <p className="text-gray-600 mt-2">
                        <span className="font-semibold text-darkgreen">
                          ${product.price}
                        </span>
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 md:mt-0 flex items-center gap-6">
                    <p className="text-lg font-semibold text-darkgreen">
                      ${product.price}
                    </p>
                    <button
                      onClick={() => removedFromCart(product.id)}
                      className="text-red-500 hover:text-red-700 text-sm font-medium transition"
                    >
                      Eliminar
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-col md:flex-row justify-between items-center mt-10 pt-6 border-t border-gray-200 gap-4">
              <div className="text-center md:text-left">
                <p className="text-gray-600">Total ({itemsCount} productos)</p>
                <p className="text-2xl font-semibold text-darkgreen">
                  ${total.toLocaleString()}
                </p>
              </div>

              <div className="flex gap-4">
                <button
                  onClick={clearCart}
                  className="px-5 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition"
                >
                  Vaciar carrito
                </button>

                <button
                  onClick={handleCheckOut}
                  className="px-6 py-3 bg-darkgreen text-white font-semibold rounded-lg hover:bg-green-700 transition"
                >
                  Finalizar compra
                </button>
              </div>
            </div>
          </>
        )}
      </section>
    </main>
  );
}
