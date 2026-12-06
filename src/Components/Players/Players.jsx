import React, { use } from "react";
import "./Players.css";
import PlayerCard from "../PlayerCard/PlayerCard";

const Players = ({ playersJSON }) => {
  const playersResponse = use(playersJSON);
  const playersData = playersResponse.data;

  return (
    <section className="section-players lg:pt-20 lg:pb-[378px]">
      <div className="global-padding">
        <div className="container-regular">
          <div className="players_content">
            {/* Players Header */}
            <div className="flex justify-between mb-8">
              <h2 className="font-sora text-h3 font-bold">Available Players</h2>
              <div className="border border-bpl/10 flex items-center rounded-xl overflow-hidden">
                <button className="px-[30px] py-3.5 bg-bplSec font-bold">
                  Available
                </button>
                <button className="px-5 py-3.5">
                  Selected <span>0</span>
                </button>
              </div>
            </div>

            {/* Players List */}
            <div className="grid grid-cols-3 gap-6">
              {playersData.map((player) => (
                <PlayerCard key={player.id} player={player} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Players;
