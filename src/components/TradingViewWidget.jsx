import { useEffect } from "react";

export default function TradingViewWidget() {
  useEffect(() => {
    const id = "tv-market-overview-script";

    if (document.getElementById(id)) return;

    const script = document.createElement("script");
    script.id = id;
    script.type = "module";
    script.src =
      "https://widgets.tradingview-widget.com/w/en/tv-market-overview.js";

    document.body.appendChild(script);
  }, []);

  const sectors = JSON.stringify([
    {
      sectionName: "Markets",
      symbols: [
        "OANDA:XAUUSD",
        "OANDA:XAGUSD",
        "BINANCE:BTCUSDT",
        "BINANCE:ETHUSDT",
      ],
    },
  ]);

  return (
    <div className="bg-white rounded-2xl shadow p-2">
      <tv-market-overview
        symbol-sectors={sectors}
      ></tv-market-overview>
    </div>
  );
}