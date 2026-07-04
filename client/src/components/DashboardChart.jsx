import {
  Chart as ChartJS,
  ArcElement,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
} from "chart.js";

import { Pie, Bar } from "react-chartjs-2";

ChartJS.register(
  ArcElement,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend
);

function DashboardChart({ crops }) {
  const kharif = crops.filter(c => c.season === "Kharif").length;
  const rabi = crops.filter(c => c.season === "Rabi").length;
  const zaid = crops.filter(c => c.season === "Zaid").length;

  const pieData = {
    labels: ["Kharif", "Rabi", "Zaid"],
    datasets: [
      {
        label: "Crops",
        data: [kharif, rabi, zaid],
        backgroundColor: [
          "#16a34a",
          "#f59e0b",
          "#3b82f6",
        ],
      },
    ],
  };

  const barData = {
    labels: crops.map(c => c.cropName),
    datasets: [
      {
        label: "Price",
        data: crops.map(c => c.price),
        backgroundColor: "#16a34a",
      },
    ],
  };

  return (
    <div className="grid md:grid-cols-2 gap-8 mt-10">

      <div className="bg-white p-6 rounded shadow">
        <h2 className="text-xl font-bold text-center mb-5">
          🌾 Crops by Season
        </h2>

        <Pie data={pieData} />
      </div>

      <div className="bg-white p-6 rounded shadow">
        <h2 className="text-xl font-bold text-center mb-5">
          💰 Crop Price Chart
        </h2>

        <Bar data={barData} />
      </div>

    </div>
  );
}

export default DashboardChart;