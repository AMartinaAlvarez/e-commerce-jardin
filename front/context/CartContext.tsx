"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext"; 
import { IProduct } from "@/types/types";

interface CartContextProps {
    cartItems: IProduct[];
    addToCart: (product: IProduct) => void;
    removedFromCart: (productID: number) => void;
    clearCart:() => void;
    getTotal: () => number;
    getIdItems: ()=> number [];
    getItemsCount: () => number;
}

const CartContext = createContext<CartContextProps>({
    cartItems: [],
    addToCart: () => {},
    removedFromCart: () => {},
    clearCart:() => {},
    getTotal: () => 0,
    getIdItems: ()=>  [],
    getItemsCount: () => 0,
});

interface CartProviderProps {
    children: React.ReactElement
}

export const CartProvider: React.FC<CartProviderProps> = ({children}) => {
    const { dataUser } = useAuth(); 
    const [cartItems, setCartItems] = useState<IProduct[]>([]);

    useEffect(() => {
        if (typeof window !== "undefined" && window.localStorage){
            const dataFromLocalStorage = localStorage.getItem("cart");
            if (dataFromLocalStorage) {
                setCartItems(JSON.parse(dataFromLocalStorage))
            }
        }
    },[]);

    useEffect(() => {
        if (cartItems.length > 0) { 
            localStorage.setItem("cart", JSON.stringify(cartItems));
        }
    }, [cartItems]);

    const addToCart = (product: IProduct) => {
        if (!dataUser) {
            alert("Debes iniciar sesión para agregar productos al carrito");
            return;
        }

        const productoExiste = cartItems.some((item) => item.id === product.id);
        if (productoExiste){
            alert("Solo se puede agregar una unidad por persona.");
            return;
        }

        setCartItems((prevItems) => [...prevItems, product]);
    }

    const removedFromCart = (productId: number) => {
        setCartItems((prevItems) => prevItems.filter((item) => item.id !== productId));
    }

    const clearCart = () => {
        setCartItems([]);
        if (typeof window !== "undefined" && window.localStorage){
            const dataFromLocalStorage = localStorage.getItem("cart");
        }
    }

    const getTotal = () => {
        return cartItems.reduce((total, item) => total + item.price, 0);
    }

    const getIdItems = () => {
        return cartItems.map((item) => item.id);
    }

    const getItemsCount = () => {
        return cartItems.length;
    }

    return ( 
        <CartContext.Provider value={{
            cartItems,
            addToCart,
            removedFromCart,
            clearCart,
            getTotal,
            getIdItems,
            getItemsCount
        }}>
            {children}
        </CartContext.Provider> 
    )
}
export const useCart = () => useContext(CartContext)