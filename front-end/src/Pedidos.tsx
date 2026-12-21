import { Calendar, User, Watch } from "lucide-react";
import { useState } from "react";

const Pedidos = () => {
  const [category, setCategory] = useState("Pendente");

  const handleCategory = (newCategory: string) => {
    setCategory(newCategory);
  };

  const getCategoryClass = (categoryName: string) => {
    const elementoSelecionado =
      "md:text-md flex h-7 w-24 cursor-pointer items-center justify-center rounded-md border-1 border-[#F2DAAC] bg-[#F2DAAC] text-sm font-bold text-[#161410] md:h-9 md:w-32";
    const elementoNaoSelecionado =
      "md:text-md flex h-7 w-24 cursor-pointer items-center justify-center rounded-md border-1 border-[#F2DAAC] bg-[#161410] text-sm font-bold text-[#F2DAAC] hover:bg-[#F2DAAC] hover:text-[#161410] md:h-9 md:w-32";

    if (category === categoryName) {
      return elementoSelecionado;
    } else {
      return elementoNaoSelecionado;
    }
  };

  return (
    <div className="mx-auto w-full px-3 text-white md:w-[737px] md:px-0">
      {/*Categoirias*/}
      <div className="mt-1 mb-3 flex gap-2 md:my-3">
        <div
          className={getCategoryClass("Pendente")}
          onClick={() => handleCategory("Pendente")}
        >
          Pendente
        </div>
        <div
          className={getCategoryClass("Retirado")}
          onClick={() => handleCategory("Retirado")}
        >
          Retirado
        </div>
        <div
          className={getCategoryClass("Cancelado")}
          onClick={() => handleCategory("Cancelado")}
        >
          Cancelado
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3">
        <div className="rounded-md bg-[#F2DAAC] p-2 text-[#32343E]">
          <div className="flex justify-between">
            <p>#1</p>
            <select name="" id="" className="font-bold">
              <option value="" defaultChecked disabled>
                Pendente
              </option>
              <option value="">Retirado</option>
              <option value="">Cancelado</option>
            </select>
          </div>

          <div className="mt-2 flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <User size={16} />
              <p className="text-xs">Carlos Eduardo</p>
            </div>

            <div className="flex items-center gap-2">
              <Calendar size={16} />
              <p className="text-xs">18/12/2027</p>
            </div>

            <div className="flex gap-4">
              <div className="flex items-center gap-2">
                <Watch size={16} />
                <p className="text-xs">23:30</p>
              </div>
              <div className="flex items-center gap-2">
                <Watch size={16} />
                <p className="text-xs">23:30</p>
              </div>
            </div>

            <div className="mt-1 h-[2px] w-full bg-[#32343E]"></div>

            <p className="text-right text-lg font-bold">R$124,78</p>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Pedidos;
