import { FaCheckCircle, FaStar } from "react-icons/fa";
import type { ITechnology } from "../../type";
import { type Dispatch, type SetStateAction } from "react";
import { Bounce, toast } from "react-toastify";

export interface ITechnologyProps {
  technology: ITechnology;
  stackCart: ITechnology[];
  setStackCart: Dispatch<SetStateAction<ITechnology[]>>;
}

export default function Technology({
  technology,
  stackCart,
  setStackCart,
}: ITechnologyProps) {
  const isSelected = stackCart.some((item) => item.id === technology.id);

  const handleAddToStack = (technology: ITechnology) => {
    setStackCart([...stackCart, technology]);
    toast.success(`${technology.name} is successfully Added`, {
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
    <div
      className={`card bg-base-100 border border-gray-100 ${isSelected ? "border border-pink-300" : ""} rounded-2xl shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300`}
    >
      <div className="card-body p-4 sm:p-5 gap-3">
        {/* Icon and Badge */}
        <div className="flex items-center justify-between">
          <div className="w-10 h-10 rounded-xl bg-base-200/60 flex items-center justify-center p-2">
            <img
              className="w-full h-full object-contain"
              src={technology.icon}
              alt={technology.name}
            />
          </div>

          <span
            className={`badge badge-sm badge-soft font-medium ${technology.badge === "Popular" || technology.badge === "Containers" || technology.badge === "Secure" ? "badge-info" : technology.badge === "Versatile" || technology.badge === "Flexible" ? "badge-success" : technology.badge === "Fast" || technology.badge === "Design" ? "badge-secondary" : technology.badge === "Essential" || technology.badge === "Easy to Learn" ? "badge-accent" : technology.badge === "Top SQL" ? "badge-primary" : ""}`}
          >
            {technology.badge}
          </span>
        </div>

        {/* Technology Name */}
        <h4 className="text-lg font-bold text-gray-900 tracking-tight">
          {technology.name}
        </h4>

        {/* Description */}
        <p className="text-sm text-gray-500 leading-relaxed line-clamp-3 min-h-15">
          {technology.description}
        </p>

        {/* Technology Information */}
        <div className="flex items-center justify-between gap-2 flex-wrap text-xs">
          <span className="badge badge-ghost badge-sm text-gray-600">
            {technology.category}
          </span>

          <span className="text-gray-500 font-medium">
            {technology.difficulty}
          </span>

          <span className="flex items-center gap-1 font-semibold text-gray-700">
            <FaStar className="text-amber-400" />
            {technology.rating}
          </span>
        </div>

        {/* Add to Stack Button */}
        <button
          onClick={() => handleAddToStack(technology)}
          disabled={isSelected}
          className={`btn btn-sm w-full rounded-lg bg-gray-900 ${isSelected ? "bg-pink-600" : "hover:bg-pink-600"} text-white border-none font-medium normal-case mt-1 transition-colors duration-300`}
        >
          {isSelected ? (
            <span className="flex items-center gap-1.5 font-bold">
              <FaCheckCircle className="text-lg" /> Added to Stack
            </span>
          ) : (
            <span className="">"Add to Stack"</span>
          )}
        </button>
      </div>
    </div>
  );
}
