import { Flag, User } from "lucide-react";
import { toast } from "sonner";

const PlayerCard = ({
  player,
  setCoin,
  coin,
  handleSelectItem,
  isSelected,
}) => {
  const { id, name, profile, country, batting, price, rating, type } = player;

  const handleSelectedPlayer = () => {
    if (coin < price) {
      toast.error(`You need ${price - coin} more coins`);
      return;
    }
    const added = handleSelectItem(id);
    if (added) {
      setCoin(coin - price);
      toast.success(`${name} is Selected`);
    }
  };

  return (
    <div className="p-4 lg:p-6 border border-bpl/10 rounded-2xl flex flex-col gap-6 justify-between">
      <div className="w-full h-60 overflow-hidden rounded-2xl bg-bpl/10">
        <img src={profile} alt="Player Profile Picture" />
      </div>
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-4 pb-4 border-b border-b-bpl/10">
          <div className="flex items-center gap-4">
            <User strokeWidth={1.75} className="w-6 h-6" />
            <span className="text-large font-semibold">{name}</span>
          </div>
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <Flag strokeWidth={1.75} className="w-6 h-6 text-bpl/50" />
              <span className="text-regular text-bpl/50">{country}</span>
            </div>
            <button className="py-[9px] px-4 text-small bg-bpl/5 rounded-[8px]">
              {type}
            </button>
          </div>
        </div>
        <div className="">
          <div className="flex justify-between items-center">
            <span className="text-regular font-semibold">Rating</span>
            <span>{rating}</span>
          </div>
          <div className="mt-4 mb-3 flex justify-between items-center">
            <span className="text-regular font-semibold">Batting</span>
            <span>{batting}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-regular font-semibold">Price: {price}</span>
            <button
              onClick={handleSelectedPlayer}
              className="btn btn-outline text-small font-normal border-bpl/10 hover:bg-bplSec"
              disabled={isSelected}
            >
              {isSelected ? "Selected" : "Choose Player"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlayerCard;
