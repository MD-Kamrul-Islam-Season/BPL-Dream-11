import React, { useState, type Dispatch, type SetStateAction } from "react";
import type { Iplayer } from "../../types/playerTypes";
import { FaUser, FaGlobe, FaBaseballBall } from "react-icons/fa";
import { GiCricketBat } from "react-icons/gi";
import { Bounce, toast } from "react-toastify";
interface IPlayerCardProps {
  player: Iplayer[];
  coin: number;
  setCoin: Dispatch<SetStateAction<number>>;
  selectedPlayers: Iplayer[];
  setSelectedPlayers: Dispatch<SetStateAction<Iplayer[]>>;
}
const PlayerCard = ({
  player,
  coin,
  setCoin,
  selectedPlayers,
  setSelectedPlayers,
}: IPlayerCardProps) => {
  const [isSelected, setIsSelected] = useState(false);
  const handleSelectedPlayers = () => {
    setIsSelected(true);
    const newCoinPrice = coin - player.price;
    if (newCoinPrice >= 0) {
      setCoin(newCoinPrice);
      toast.success(`${player.playerName} is purchased succesfully`, {
        position: "top-center",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "colored",
        transition: Bounce,
      });
    } else {
      toast.error("Coin is insufficient", {
        position: "top-center",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "colored",
        transition: Bounce,
      });
    }
    //Selected players Logic
    setSelectedPlayers([...selectedPlayers, player]);
  };

  return (
    <div className="card bg-base-100 border border-base-300 rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden">
      {/* Player Image */}
      <figure className="bg-base-200 p-4">
        <img
          src={player.playerImg}
          alt={player.playerName}
          className="w-full h-52  rounded-xl transition-transform duration-300 hover:scale-105"
        />
      </figure>

      <div className="card-body p-5">
        {/* Player Name */}
        <div className="flex items-center gap-3">
          <div className="bg-primary/10 text-primary p-3 rounded-full">
            <FaUser size={18} />
          </div>

          <h2 className="text-xl font-bold">{player.playerName}</h2>
        </div>

        <div className="divider my-1"></div>

        {/* Country and Player Type */}
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2 text-base-content/70">
            <FaGlobe />
            <span className="font-medium">{player.origin}</span>
          </div>

          <span className="badge badge-primary badge-outline font-semibold py-3">
            {player.playerType}
          </span>
        </div>

        {/* Player Ratings */}
        <div className="space-y-3 mt-3">
          <h3 className="font-bold text-lg">Player Details</h3>

          <div className="flex justify-between items-center bg-base-200 p-3 rounded-xl">
            <div className="flex items-center gap-2">
              <GiCricketBat className="text-primary text-xl" />
              <span className="font-medium">Batting</span>
            </div>

            <span className="text-sm font-semibold">{player.battingStyle}</span>
          </div>

          <div className="flex justify-between items-center bg-base-200 p-3 rounded-xl">
            <div className="flex items-center gap-2">
              <FaBaseballBall className="text-primary" />
              <span className="font-medium">Bowling</span>
            </div>

            <span className="text-sm font-semibold">{player.bowlingStyle}</span>
          </div>
        </div>

        <div className="divider my-1"></div>

        {/* Price and Button */}
        <div className="flex justify-between items-center gap-2">
          <div>
            <p className="text-xs text-base-content/60 font-medium">
              Player Price
            </p>
            <h2 className="text-2xl font-extrabold text-primary">
              ${player.price}
            </h2>
          </div>

          <button
            onClick={() => handleSelectedPlayers()}
            className={`btn btn-primary rounded-xl px-5`}
            disabled={isSelected === true ? true : false}
          >
            {isSelected === true ? "Selected" : "Choose Player"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default PlayerCard;
