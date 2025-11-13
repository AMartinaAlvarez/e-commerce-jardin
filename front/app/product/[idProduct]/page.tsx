
import { AddCartButton } from "@/app/components/AddCardButtom"
import { mockProducts } from "../../../helpers/mockProducts"
import { getProductById } from "@/services/products.service"
import { IProduct } from "@/types/types"
import { notFound } from "next/navigation"

type ProductPageProps = {
  params: {
    idProduct: string
  }
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { idProduct } = await params 

  let product: IProduct

  try {
    product = await getProductById(idProduct);
  } catch (error) {
    notFound();
  }
 
  if (!product) {
    return (
      <main className="p-10 text-center">
        <h1 className="text-2xl font-bold text-red-600">Producto no encontrado</h1>
        <p className="text-gray-500 mt-2">Verificá el ID: {idProduct}</p>
      </main>
    )
  }

  return (
    <main className="p-10 flex flex-col md:flex-row gap-10 max-w-5xl mx-auto bg-white rounded-2xl shadow-lg">
      <div className="flex-1 flex justify-center items-center">
        <img
          src={product.image}
          alt={product.name}
          className="w-80 h-80 object-cover rounded-xl shadow-md"
        />
      </div>

      <div className="flex-1 flex flex-col justify-between">
        <div>
          <h1 className="text-3xl font-bold text-darkgreen leading-tight">
            {product.name}
          </h1>
          <p className="mt-4 text-gray-600 leading-relaxed">
            {product.description}
          </p>
        </div>
       <div>
         <AddCartButton product = {product} />
       </div>
        
      </div>
    </main>
  )
}
