"use client";

import { useCart } from "@/context/CartContext";
import { IProduct } from "@/types/types";

interface buttonProps {
  product: IProduct;
}
 
 export  const AddCartButton = ({product}: buttonProps) => {
    const {addToCart} = useCart()
    return (
 <div>
  <button onClick ={() => addToCart(product) } 
  className="bg-orange hover:bg-orange2 text-white font-medium py-2 px-4 rounded-xl flex items-center gap-2 transition">

            Agregar al carrito
          </button>
</div>
    )
 }