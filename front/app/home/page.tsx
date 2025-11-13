import { getAllProducts } from "@/services/products.service";
import ProductCard from "../components/Cards/card";


export default async function HomePage() {

const allProducts = await getAllProducts();
  return (
    <main className="p-10">
      <h1 className="text-5xl text-darkgreen font-bold mb-6 text-center ">Productos disponibles</h1>
      <h2 className="text-3xl text-beige text-center ">Todo lo que necesitas para tu jardín</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
  {allProducts.map((product) => (
    <div className="p-4 rounded-xl shadow hover:shadow-lg transition" key={product.name}>
      <ProductCard product={product} />
    </div>
  ))}
   </div>
 </main>
  )
} 