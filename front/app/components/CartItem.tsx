import { IProduct } from "@/types/types";


interface CartItemProps {
  product: IProduct & { quantity: number };
  onRemove: () => void;
}

export default function CartItem({ product, onRemove }: CartItemProps) {
  return (
    <div className="flex flex-col md:flex-row items-center justify-between border border-gray-200 rounded-xl p-4 shadow-sm hover:shadow-md transition">
      <div className="flex items-center gap-4">
        <img
          src={product.image}
          alt={product.name}
          className="w-24 h-24 object-cover rounded-lg"
        />
        <div>
          <h2 className="text-lg font-semibold text-gray-800">{product.name}</h2>
          <p className="text-sm text-gray-500 mt-1">
            {product.description?.slice(0, 80)}...
          </p>
          <p className="text-gray-600 mt-2">
            <span className="font-semibold text-darkgreen">${product.price}</span> x {product.quantity}
          </p>
        </div>
      </div>

      <div className="mt-4 md:mt-0 flex items-center gap-6">
        <p className="text-lg font-semibold text-darkgreen">
          ${(product.price * product.quantity).toFixed(2)}
        </p>
        <button
          onClick={onRemove}
          className="text-red-500 hover:text-red-700 text-sm font-medium transition"
        >
          Eliminar
        </button>
      </div>
    </div>
  );
}