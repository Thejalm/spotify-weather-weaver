import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
} from "chart.js";
import { Line } from "react-chartjs-2";

// ✅ REQUIRED REGISTRATION (FIXES "category" error)
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend
);

export default function MoodChart({ temperature, valence }) {
  const data = {
    labels: ["Today"],
    datasets: [
      {
        label: "Temperature (°C)",
        data: [temperature],
      },
      {
        label: "Music Valence",
        data: [valence],
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
  };

  return (
    <div style={{ height: "300px", maxWidth: "600px" }}>
      <Line data={data} options={options} />
    </div>
  );
}
