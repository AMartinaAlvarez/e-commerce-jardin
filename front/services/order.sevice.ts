const APIURL = process.env.NEXT_PUBLIC_API_URL;

export const createOrder = async (idProducts: number[], token: string) => {
  try {
     console.log("Creating order with products:", idProducts, "and token:", token)
    const response = await fetch(`${APIURL}/orders`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: token, 
      },
      body: JSON.stringify({ products: idProducts }),
    });

    if (!response.ok) {
      const errorData = await response.text();
      console.error("Server error:", errorData);
      throw new Error(`Error al crear la orden: ${response.status} ${response.statusText}`);
    }

    const orders = await response.json();
    return orders;
  } catch (error: any) {
    console.error("createOrder error:", error);
    throw error;
  }
};


    export const getAllOrders = async (token: string) => {
  try {
    const response = await fetch(`${APIURL}/users/orders`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: token, 
      },
    })
    if (!response.ok) throw new Error("Error al obtener las órdenes");

    const orders = await response.json();
    return orders;
  } catch (error: any) {
    throw new Error(error);
  }
};