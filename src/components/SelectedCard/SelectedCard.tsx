import { MdOutlineCancel } from "react-icons/md";
import type { ITechnology } from "../../type";
import type { Dispatch, SetStateAction } from "react";
import { Bounce, toast } from "react-toastify";

interface ISelectedCardProps {
  selectedStack: ITechnology;
  stackCart: ITechnology[];
  setStackCart: Dispatch<SetStateAction<ITechnology[]>>;
}

const SelectedCard = ({
  selectedStack,
  stackCart,
  setStackCart,
}: ISelectedCardProps) => {
  const handleRemove = (removeItem: ITechnology) => {
    const remainStackCard = stackCart.filter(
      (stackItem) => stackItem.id !== removeItem.id,
    );
    setStackCart(remainStackCard);
    toast.error(`${removeItem.name} is Removed from your cart.`, {
      position: "top-center",
      autoClose: 5000,
      hideProgressBar: false,
      closeOnClick: false,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "light",
      transition: Bounce,
    });
  };

  return (
    <div className="flex justify-between items-center shadow-sm rounded-xl p-5 mb-3">
      <div className="flex gap-2">
        <div className="w-10 h-10">
          <img src={selectedStack.icon} alt="" />
        </div>
        <div>
          <h5 className="text-lg font-bold">{selectedStack.name}</h5>
          <p className="text-xs text-gray-500 font-semibold">
            {selectedStack.category}
          </p>
        </div>
      </div>
      <button
        onClick={() => handleRemove(selectedStack)}
        className=" cursor-pointer rounded"
      >
        <MdOutlineCancel className="text-3xl shadow-lg rounded-full hover:text-red-500 font-medium normal-case mt-1 transition-color duration-300" />
      </button>
    </div>
  );
};

export default SelectedCard;
