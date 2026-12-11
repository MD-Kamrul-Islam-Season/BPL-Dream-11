import { use, useState, type Dispatch, type SetStateAction } from "react";
import type { Iplayer } from "../../types/playerTypes";
import AvailablePlayers from "./AvailablePlayers";
import SelectedPlayers from "./SelectedPlayers";
interface PlayersProps {
  playersPromise: Promise<Iplayer[]>;
  coin: number;
  setCoin: Dispatch<SetStateAction<number>>;
}
const Players = ({ playersPromise, coin, setCoin }: PlayersProps) => {
  const players = use(playersPromise);
  const [buttonType, setButtonType] = useState();
  const [selectedPlayers, setSelectedPlayers] = useState<Iplayer[]>([]);

  console.log(buttonType);
  const handleUpdateBtnType = (type: "available" | "selected") => {
    setButtonType(type);
  };
  return (
    <div className="w-[90%] mx-auto mt-8">
      <div className="flex justify-between gap-4 mb-3">
        <h2 className="font-bold text-xl">
          {buttonType === "available"
            ? "Available Players"
            : "Selected Players"}
        </h2>
        <div>
          <button
            onClick={() => handleUpdateBtnType("available")}
            className={`btn rounded-r-none ${buttonType === "available" ? "btn-success" : ""}`}
          >
            Available
          </button>
          <button
            onClick={() => handleUpdateBtnType("selected")}
            className={`btn rounded-l-none ${buttonType === "selected" ? "btn-success" : ""}`}
          >
            Selected
          </button>
        </div>
      </div>
      {buttonType === "available" ? (
        <AvailablePlayers
          players={players}
          coin={coin}
          setCoin={setCoin}
          selectedPlayers={selectedPlayers}
          setSelectedPlayers={setSelectedPlayers}
        ></AvailablePlayers>
      ) : (
        <SelectedPlayers
          selectedPlayers={selectedPlayers}
          setSelectedPlayers={setSelectedPlayers}
          coin={coin}
          setCoin={setCoin}
        ></SelectedPlayers>
      )}
    </div>
  );
};

export default Players;
