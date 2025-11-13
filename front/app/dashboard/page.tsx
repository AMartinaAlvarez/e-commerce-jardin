"use client";

import { getAllOrders } from "@/services/orders.service";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { Order } from "@/interface/orderInterface";

export default function Dashboard() {
  const { dataUser } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchOrders = async () => {
      if (!dataUser?.token) {
        setOrders([]);
        return;
      }

      setIsLoading(true);
      setError(null);

      try {
        const response = await getAllOrders(dataUser.token);
        console.log("Orders response:", response); // Temporal para debug
        setOrders(response);
      } catch (err) {
        console.error("Error al obtener órdenes:", err);
        setError("Ocurrió un error al cargar tus órdenes.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchOrders();
  }, [dataUser?.token]);

  const totalOrders = orders.length;
  const completedOrders = orders.filter((o) => o.status === "completed").length;
  const pendingOrders = orders.filter((o) => o.status === "pending").length;

  return (
    <main className="min-h-screen bg-gray-50 py-12 px-6 md:px-16">
      <section className="max-w-6xl mx-auto bg-white rounded-2xl shadow-md p-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-10">
          <h1 className="text-3xl font-bold text-darkgreen">Mi Panel</h1>
          <Link
            href="/"
            className="mt-4 md:mt-0 inline-block text-darkgreen border border-darkgreen hover:bg-darkgreen hover:text-white font-medium rounded-lg px-5 py-2 transition"
          >
            Volver a la tienda
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12">
          <div className="bg-gray-50 border border-gray-200 rounded-xl p-6 text-center shadow-sm">
            <h3 className="text-lg font-semibold text-gray-700 mb-1">
              Órdenes totales
            </h3>
            <p className="text-2xl font-bold text-darkgreen">{totalOrders}</p>
          </div>
          <div className="bg-gray-50 border border-gray-200 rounded-xl p-6 text-center shadow-sm">
            <h3 className="text-lg font-semibold text-gray-700 mb-1">
              Completadas
            </h3>
            <p className="text-2xl font-bold text-green-600">{completedOrders}</p>
          </div>
          <div className="bg-gray-50 border border-gray-200 rounded-xl p-6 text-center shadow-sm">
            <h3 className="text-lg font-semibold text-gray-700 mb-1">
              Pendientes
            </h3>
            <p className="text-2xl font-bold text-yellow-600">{pendingOrders}</p>
          </div>
        </div>

        {isLoading && (
          <p className="text-gray-600 text-center py-6">Cargando órdenes...</p>
        )}
        {error && <p className="text-red-500 text-center py-6">{error}</p>}

        {!isLoading && !error && (
          <>
            {orders.length === 0 ? (
              <div className="text-center text-gray-600 py-16 border border-dashed border-gray-200 rounded-xl">
                <p className="text-lg mb-4">Aún no tenés órdenes registradas.</p>
                <Link
                  href="/"
                  className="text-darkgreen font-medium hover:underline"
                >
                  Ir a comprar productos
                </Link>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="bg-gray-100 text-left text-gray-700 text-sm uppercase tracking-wide">
                      <th className="py-3 px-4 rounded-tl-xl">Orden</th>
                      <th className="py-3 px-4">Fecha</th>
                      <th className="py-3 px-4">Estado</th>
                      <th className="py-3 px-4">Productos</th>
                      <th className="py-3 px-4 rounded-tr-xl text-right">
                        Total
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.map((order) => {
                      const products = order.product || order.products || [];
                      const total = products.reduce(
                        (acc, p) => acc + p.price,
                        0
                      );
                      return (
                        <tr
                          key={order.id}
                          className="border-b border-gray-100 hover:bg-gray-50 transition"
                        >
                          <td className="py-4 px-4 font-semibold text-gray-800">
                            #{order.id}
                          </td>
                          <td className="py-4 px-4 text-gray-600">
                            {new Date(order.date).toLocaleDateString()}
                          </td>
                          <td className="py-4 px-4">
                            <span
                              className={`px-3 py-1 text-sm font-medium rounded-full ${
                                order.status === "completed"
                                  ? "bg-green-100 text-green-700"
                                  : order.status === "pending"
                                  ? "bg-yellow-100 text-yellow-700"
                                  : "bg-gray-100 text-gray-600"
                              }`}
                            >
                              {order.status}
                            </span>
                          </td>
                          <td className="py-4 px-4 text-gray-700">
                            {products.map((p) => p.name).join(", ")}
                          </td>
                          <td className="py-4 px-4 text-darkgreen font-semibold text-right">
                            ${total.toLocaleString()}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </>
        )}
      </section>
    </main>
  );
}