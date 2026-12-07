import React, { use, useState } from "react";
import "./Players.css";
import PlayerCard from "../PlayerCard/PlayerCard";
import SelectedPlayer from "../SelectedPlayer/SelectedPlayer";
import { toast } from "sonner";

const Players = ({ playersJSON, coin, setCoin }) => {
  const playersResponse = use(playersJSON);
  const playersData = playersResponse.data;

  const [availableType, setAvailableType] = useState("available");

  const handleAvailableType = (value) => {
    setAvailableType(value);
  };

  const [selectedItems, setSelectedItems] = useState([]);

  const handleSelectItem = (id) => {
    if (selectedItems.length >= 6) {
      toast.error('You can only select up to 6 players');
      return false;
    }
    const player = playersData.find((player) => player.id === id);
    setSelectedItems([...selectedItems, player]);
    return true;
  };

  const handleRemoveItem = (id) => {
    const selecteditems = selectedItems.filter((items) => items.id !== id);
    setSelectedItems(selecteditems);
  };

  const handleCoin = (id) => {
    setCoin(prev => prev + id);
  };

  return (
    <section className="section-players lg:pt-20 lg:pb-[378px]">
      <div className="global-padding">
        <div className="container-regular">
          <div className="players_content">
            {/* Players Header */}
            <div className="flex justify-between mb-8">
              <h2 className="font-sora text-h3 font-bold">
                {availableType === "available" ? (
                  "Available Players"
                ) : (
                  <span>Selected Players {selectedItems.length}/6 </span>
                )}
              </h2>
              <div className="border border-bpl/10 flex items-center rounded-xl overflow-hidden">
                <button
                  onClick={() => handleAvailableType("available")}
                  className={`px-[30px] py-3.5 ${availableType === "available" ? "bg-bplSec font-bold" : "bg-white font-normal"}`}
                >
                  Available
                </button>
                <button
                  onClick={() => handleAvailableType("selected")}
                  className={`px-5 py-3.5 ${availableType === "selected" ? "bg-bplSec font-bold" : "bg-white font-normal"}`}
                >
                  Selected{" "}
                  <span className="font-semibold">
                    ({selectedItems.length})
                  </span>
                </button>
              </div>
            </div>

            {/* Players List */}
            {availableType === "available" ? (
              <div className="grid grid-cols-3 gap-6">
                {playersData.map((player) => (
                  <PlayerCard
                    key={player.id}
                    coin={coin}
                    setCoin={setCoin}
                    player={player}
                    handleSelectItem={handleSelectItem}
                    isSelected={selectedItems.some(
                      (item) => item.id === player.id,
                    )}
                  />
                ))}
              </div>
            ) : (
              <div>
                <SelectedPlayer
                  handleRemoveItem={handleRemoveItem}
                  selectedItems={selectedItems}
                  handleCoin={handleCoin}
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Players;
