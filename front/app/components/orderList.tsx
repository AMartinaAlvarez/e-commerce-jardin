"use client";

import { useAuth } from "@/context/AuthContext";
import { Order } from "@/interface/orderInterface";
import { getAllOrders } from "@/services/orders.service";
import { useEffect, useState } from "react";

function OrderList() {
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
        const ordersResponse = await getAllOrders(dataUser.token);
        setOrders(ordersResponse);
      } catch (err) {
        console.log("Error al obtener órdenes:", err);
        setError("Ocurrió un error al cargar tus órdenes.");
        setOrders([]);
      } finally {
        setIsLoading(false);
      }
    };

    fetchOrders();
  }, [dataUser?.token]);

  if (isLoading) return <p className="text-gray-600 text-center py-6">Cargando órdenes...</p>;
  if (error) return <p className="text-red-500 text-center py-6">{error}</p>;

  return (
    <main className="min-h-screen bg-gray-50 py-12 px-6 md:px-16">
      <section className="max-w-5xl mx-auto bg-white rounded-2xl shadow-md p-8">
        <h1 className="text-3xl font-bold text-darkgreen mb-8">Mis órdenes</h1>

        {orders.length === 0 ? (
          <div className="text-center text-gray-600 py-16 border border-dashed border-gray-200 rounded-xl">
            <p className="text-lg">Aún no tenés órdenes registradas.</p>
          </div>
        ) : (
          <ul className="space-y-6">
            {orders.map((order) => (
              <li
                key={order.id}
                className="border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-md transition"
              >
                <div className="flex justify-between items-center mb-2">
                  <h2 className="text-lg font-semibold text-gray-800">
                    Orden #{order.id}
                  </h2>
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
                </div>

                <p className="text-sm text-gray-500 mb-4">
                  Fecha: {new Date(order.date).toLocaleDateString()}
                </p>

                <ul className="border-t border-gray-100 pt-4 space-y-2">
                  {(order.product || order.products || []).map((item) => (
                    <li
                      key={item.id}
                      className="flex justify-between items-center text-gray-700"
                    >
                      <span>{item.name}</span>
                      <span className="font-medium text-darkgreen">
                        ${item.price}
                      </span>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}

export default OrderList;