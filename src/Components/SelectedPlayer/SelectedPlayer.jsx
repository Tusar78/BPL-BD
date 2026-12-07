import React from "react";
import "./SelectedPlayer.css";
import { Trash } from "lucide-react";

const SelectedPlayer = ({ selectedItems, handleRemoveItem, handleCoin }) => {
  console.log(selectedItems);

  const handleDelete = (id, price) => {
    handleRemoveItem(id);
    handleCoin(price);
  };

  return (
    <div className="flex flex-col gap-6">
      {selectedItems.length
        ? selectedItems.map((item) => (
            <div className="p-6 border border-bpl/10 rounded-2xl flex items-center justify-between">
              <div className="flex items-center gap-6">
                <div className="w-20 h-20 bg-bpl/10 rounded-2xl overflow-hidden">
                  <img
                    src={item.profile}
                    alt="Player Profile"
                    className="object-cover w-full h-full"
                  />
                </div>
                <div className="flex flex-col gap-3">
                  <h3 className="text-h4 font-semibold">{item.name}</h3>
                  <span className="text-bpl/60 text-regular">
                    {item.batting}
                  </span>
                </div>
              </div>
              <div
                onClick={() => handleDelete(item.id, item.price)}
                className="p-2 rounded-xl hover:bg-red-50 cursor-pointer transition"
              >
                <Trash className="w-6 h-6 text-red-500" strokeWidth={1.75} />
              </div>
            </div>
          ))
        : "No selected item here"}
    </div>
  );
};

export default SelectedPlayer;
