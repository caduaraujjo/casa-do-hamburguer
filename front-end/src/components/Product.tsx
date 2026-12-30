import { ShoppingCart } from "lucide-react";
import type { ProductType } from "../types/Product";
import { formatterPrice } from "../utils/formatterPrice";

const Product = ({
  id,
  name,
  description,
  price,
  category,
  img,
}: ProductType) => {
  return (
    <div className="">
      <div className="flex gap-2">
        <img
          src={`./${img}`}
          className="h-[83px] w-[100px] md:h-[166px] md:w-[200px]"
        />
        <div className="flex w-full flex-col">
          <p className="text-sm font-bold uppercase md:text-lg">
            {name} ({category})
          </p>
          <p className="md:text-md flex-1 text-xs text-[#848484]">
            {description}
          </p>
          <div className="flex cursor-pointer items-center justify-end gap-2 font-bold text-[#F2DAAC]">
            <p>{formatterPrice(price)}</p>
            <ShoppingCart size={18} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Product;
