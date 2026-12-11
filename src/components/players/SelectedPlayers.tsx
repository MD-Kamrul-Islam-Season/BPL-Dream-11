import React, { type Dispatch, type SetStateAction } from "react";
import type { Iplayer } from "../../types/playerTypes";
import SelectedPlayerCard from "./SelectedPlayerCard";
interface ISelectedPlayersProps {
  selectedPlayers: Iplayer[];
  setSelectedPlayers: Dispatch<SetStateAction<Iplayer[]>>;
  coin: number;
  setCoin: Dispatch<SetStateAction<number>>;
}
const SelectedPlayers = ({
  selectedPlayers,
  setSelectedPlayers,
  coin,
  setCoin,
}: ISelectedPlayersProps) => {
  console.log(selectedPlayers, "from SelectedPlayers compo");

  if (selectedPlayers.length === 0) {
    return (
      <h2 className="text-red-500 font-bold text-4xl my-10 text-center">
        No selected players
      </h2>
    );
  }

  return (
    <div className=" grid grid-cols-1 gap-7 mt-6">
      {selectedPlayers.map((player: Iplayer, ind: number) => {
        return (
          <SelectedPlayerCard
            key={ind}
            coin={coin}
            setCoin={setCoin}
            player={player}
            selectedPlayers={selectedPlayers}
            setSelectedPlayers={setSelectedPlayers}
          />
        );
      })}
    </div>
  );
};

export default SelectedPlayers;
