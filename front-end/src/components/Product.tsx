import { ShoppingCart } from "lucide-react";
import type { ProductType } from "../types/Product";

const Product = ({ id, name, description, price, img }: ProductType) => {
  return (
    <div className="">
      <div className="flex gap-2">
        <img
          src={`./${img}`}
          className="h-[83px] w-[100px] md:h-[166px] md:w-[200px]"
        />
        <div className="flex flex-col w-full">
          <p className="text-sm font-bold uppercase md:text-lg">
            {name}
          </p>
          <p className="md:text-md flex-1 text-xs text-[#848484]">
            {description}
          </p>
          <div className="flex cursor-pointer items-center justify-end gap-2 font-bold text-[#F2DAAC]">
            <p>{price}</p>
            <ShoppingCart size={18} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Product;
