
import { IProduct } from "@/types/types";
import { AddCartButton } from "../AddCardButtom";
import Link from "next/link";

interface CardProps {
  product: IProduct;
}

function ProductCard({ product }: CardProps) {
  return (
    <div className="bg-white rounded-2xl shadow-sm overflow-hidden flex flex-col h-full border border-gray-100 hover:shadow-md transition">
      <img
        src={product.image}
        alt={`product image item ${product.name}`}
        className="w-full h-72 object-cover rounded-t-2xl"
      />

      <div className="p-5 flex flex-col flex-1">
        <h2 className="font-extrabold text-lg mb-2 text-[var(--color-darkgreen)]">
          {product.name}
        </h2>
        <p className="font-medium text-[var(--color-mossgreen)] mb-4 flex-1">
          {product.description}
        </p>

        <div className="mt-auto flex items-center justify-between border-t border-gray-200 pt-3">
          <p className="text-xl font-bold text-[var(--color-sand)]">
            ${product.price}
          </p>
          <AddCartButton product={product} />
           <Link
          href={`/product/${product.id}`}
          className="bg-darkgreen text-white font-semibold py-2 rounded-xl mt-4 text-center hover:bg-[#2f4736] transition"
        >
          Ver más
        </Link>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;