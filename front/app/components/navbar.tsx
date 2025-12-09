"use client";
import { useAuth } from "@/context/AuthContext";
import { PATHZROUTHES } from "@/helpers/pathRoutes";
import { link } from "fs";
import Link from "next/link";



export default function Navbar() {
  const {dataUser, logout} = useAuth();
 
  
  return (
    <nav className="flex justify-between items-center bg-darkgreen px-8 py-4 shadow-sm gap-6">
      <h1 className="text-3xl font-bold text-white whitespace-nowrap">
        Jardin Verde
      </h1>

      <form
        action="/search"
        method="GET"
        className="flex items-center bg-white rounded-full overflow-hidden w-full max-w-md"
      >
        <input
          type="text"
          name="q"
          placeholder="Buscar productos, plantas..."
          className="flex-1 px-4 py-2 text-gray-700 focus:outline-none"
        />
        <button
          type="submit"
          className="bg-orange hover:bg-orange2 text-white px-4 py-2 flex items-center justify-center transition"
        >
          🔍
        </button>
      </form>

      <div className="flex items-center gap-6 whitespace-nowrap">
        <Link href={PATHZROUTHES.LANDING} className="text-white hover:underline">
          Landing
        </Link>
        <Link href={PATHZROUTHES.HOME} className="text-white hover:underline">
          Home
        </Link>
        <Link href={PATHZROUTHES.DASHBOARD} className="text-white hover:underline">
          Mis Datos
        </Link>
        
        <Link
          href={PATHZROUTHES.CART}
          className="relative flex items-center gap-2 bg-orange hover:bg-orange2 text-white font-semibold py-2 px-4 rounded-lg transition"
        >
          🛒 Carrito
        </Link >
        {dataUser ? <p className=" relative flex items-center gap-2 bg-orange hover:bg-orange2 text-white font-semibold py-2 px-4 rounded-lg transition">{dataUser.user.name}</p> : <Link href={"/auth/login"}>Iniciar sesion</Link> }
        {dataUser && <button className="relative flex items-center gap-2 bg-orange hover:bg-orange2 text-white font-semibold py-2 px-4 rounded-lg transition" onClick={logout}>Logout</button> }
      </div>
    </nav>
  );
}