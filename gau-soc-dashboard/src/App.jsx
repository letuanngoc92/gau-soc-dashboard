import { useState } from "react";

import TradingViewWidget from "./components/TradingViewWidget";
import GoldPriceWidget from "./components/GoldPriceWidget";

import { goldPrices } from "./data/mockGold";
import { goldHistory } from "./data/goldHistory";

import GoldHistoryChart from "./components/GoldHistoryChart";

function App() {
  const now = new Date();
  const [selectedGold, setSelectedGold] = useState("SJC");

  return (
    <div className="min-h-screen bg-slate-100 p-4">
      <div className="text-sm text-slate-500 mb-4">
        {now.toLocaleString("vi-VN")}
      </div>

      <div className="grid gap-4">
        <TradingViewWidget />

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {goldPrices.map((item) => (
            <button
              key={item.brand}
              onClick={() =>
                setSelectedGold(item.brand)
              }
              className={
                selectedGold === item.brand
                  ? "ring-2 ring-amber-500 rounded-2xl"
                  : ""
              }
            >
              <GoldPriceWidget {...item} />
            </button>
          ))}
        </div>

        <div className="bg-white rounded-2xl shadow p-4 mt-4">
          <h2 className="text-xl font-bold mb-4">
            Lịch sử giá {selectedGold}
          </h2>

          <GoldHistoryChart
            data={goldHistory[selectedGold]}
          />
        </div>

      </div>
    </div>
  );
}

export default App;
