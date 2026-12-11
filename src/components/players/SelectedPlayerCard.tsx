import React, { useState, type Dispatch, type SetStateAction } from "react";
import type { Iplayer } from "../../types/playerTypes";
import { TbTrash } from "react-icons/tb";
interface ISelectedPlayerCardProps {
  player: Iplayer;
  selectedPlayers: Iplayer[];
  setSelectedPlayers: Dispatch<SetStateAction<Iplayer[]>>;
  coin: number;
  setCoin: Dispatch<SetStateAction<number>>;
}

const SelectedPlayerCard = ({
  coin,
  setCoin,
  player,
  selectedPlayers,
  setSelectedPlayers,
}: ISelectedPlayerCardProps) => {
  const handleRemovePlayer = (player: Iplayer) => {
    const restPlayers = selectedPlayers.filter(
      (selectedPlayer) => selectedPlayer.playerName != player.playerName,
    );

    setSelectedPlayers(restPlayers);
    const newCoinPrice = coin + player.price;
    setCoin(newCoinPrice);
  };
  return (
    <div className="flex gap-2 justify-between items-center border-2 border-gray-200 rounded-3xl py-2 px-4">
      <div className="flex gap-2">
        <img src={player.playerImg} alt="" className="h-[50px] w-[65px]" />
        <div>
          <h2 className="font-bold text-2xl">{player.playerName}</h2>
          <p>{player.playerType}</p>
        </div>
      </div>
      <span
        className="text-red-500 font-bold cursor-pointer hover:text-red-800"
        onClick={() => handleRemovePlayer(player)}
      >
        <TbTrash />
      </span>
    </div>
  );
};

export default SelectedPlayerCard;
