import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

export default function GoldHistoryChart({ data }) {
  const chartData = data.map((item) => ({
    sell: item.sell,
    date: new Date(item.lastUpdate).toLocaleDateString(
      "vi-VN",
      {
        day: "2-digit",
        month: "2-digit",
      }
    ),
  }));

  return (
    <div className="bg-white rounded-xl shadow p-4">
      <ResponsiveContainer width="100%" height={180}>
        <LineChart
          data={chartData}
          margin={{
            top: 5,
            right: 10,
            left: 0,
            bottom: 5,
          }}
        >
          <XAxis
            dataKey="date"
            tick={{ fontSize: 11 }}
            tickLine={false}
          />

          <YAxis
            width={45}
            tick={{ fontSize: 11 }}
            tickLine={false}
            tickFormatter={(value) =>
              `${Math.round(value / 1000000)}M`
            }
          />

          <Tooltip
            formatter={(value) => [
              `${Number(value).toLocaleString(
                "vi-VN"
              )} ₫`,
              "Giá bán",
            ]}
            contentStyle={{
              fontSize: "12px",
              borderRadius: "8px",
            }}
          />

          <Line
            type="monotone"
            dataKey="sell"
            stroke="#f59e0b"
            strokeWidth={2}
            dot={{ r: 3 }}
            activeDot={{ r: 5 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}