export default function GoldPriceWidget({
  brand,
  buy,
  sell,
  change,
  lastUpdate,
}) {
  return (
    <div className="bg-white rounded-xl shadow p-4">
      <div className="font-bold text-lg">{brand}</div>

      <div className="text-sm text-slate-500">
        Mua: {buy.toLocaleString()}
      </div>

      <div className="text-sm text-slate-500">
        Bán: {sell.toLocaleString()}
      </div>

      <div
        className={`font-semibold mt-2 ${
          change >= 0 ? "text-green-600" : "text-red-600"
        }`}
      >
        {change >= 0 ? "▲" : "▼"}{" "}
        {Math.abs(change).toLocaleString()}
      </div>

      <div className="text-xs text-slate-400 mt-2">
        Cập nhật: {lastUpdate}
      </div>
    </div>
  );
}