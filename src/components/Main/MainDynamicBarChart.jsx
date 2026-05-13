import React, { useMemo, useState, useEffect } from "react";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const DEFAULT_COLORS = [
  "#2F4858",
  "#33658A",
  "#86BBD8",
  "#F6AE2D",
  "#F26419",

];
const wrapLabel = (label, maxCharsPerLine = 15) => {
  if (!label) return "";
  const words = String(label).split(" ");

  const lines = [];
  let currentLine = "";

  words.forEach((word) => {
    if ((currentLine + " " + word).trim().length > maxCharsPerLine) {
      if (currentLine) lines.push(currentLine);
      currentLine = word;
    } else {
      currentLine = (currentLine + " " + word).trim();
    }
  });

  if (currentLine) lines.push(currentLine);

  return lines;
};

const MainDynamicBarChart = ({

  labels = [],
  datasets = [],
  title,
  stacked = false,
  showGrid = true,
  min = 0,
  max,
  stepSize,
  height = 400,
  rtl = true,
  showLegend = true,
  ...props
}) => {
  const [isNarrow, setIsNarrow] = useState(false);
  useEffect(() => {
    const handleResize = () => {
      setIsNarrow(window.innerWidth < 900); // هر breakpointی دوست داری
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);
  const data = useMemo(
    () => ({
      labels,
      datasets: datasets.map((ds, index) => ({
        ...ds,
        backgroundColor:
          ds.backgroundColor || DEFAULT_COLORS[index % DEFAULT_COLORS.length],
        borderRadius: 5,
        maxBarThickness: 20,
        barPercentage: 0.9,
        categoryPercentage: 0.7,
      })),
    }),
    [labels, datasets]
  );

  const options = useMemo(
    () => ({
      responsive: true,
      maintainAspectRatio: false,
      locale: "fa-IR",
      plugins: {
        legend: {
          display: showLegend,
          position: "top",
          rtl,
          labels: {
            font: {
              family: "IRANYekan, sans-serif",
            },
          },
        },
        title: {
          display: !!title,
          text: title,
          font: {
            family: "IRANYekan, sans-serif",
            size: 16,
            weight: "bold",
          },
        },
        tooltip: {
          rtl,
        },
      },
      scales: {
        x: {
          stacked,
          offset: true,
          grid: {
            display: showGrid,
            offset: true,
          },
          ticks: {
            callback: function (value, index) {
              const label = labels[index];

              // روی عرض بزرگ → خط‌ها بلندتر
              // روی عرض کوچک → خط‌ها کوتاه‌تر (بیشتر می‌پیچه)
              const maxCharsPerLine = isNarrow ? 10 : 18;

              return wrapLabel(label, maxCharsPerLine);
            },
            maxRotation: 0,
            minRotation: 0,
            autoSkip: false,
            font: {
              size: isNarrow ? 10 : 14,
              family: "IRANYekanBold, sans-serif",

            },
          },
        },
        y: {
          stacked,
          grid: {
            display: showGrid,
          },

          beginAtZero: min === <span className="font-IRANYekanBold">0</span>,
          min,
          max,
          ticks: {
            stepSize,
            font: {
              family: "IRANYekan, sans-serif"
            }
          },
        },
      },
    }),
    [title, stacked, showGrid, min, max, stepSize, rtl, showLegend]
  );

  return (
    <div style={{ width: "100%", height }} dir={rtl ? "rtl" : "ltr"}>
      <Bar data={data} options={options} />
    </div>
  );
};

export default MainDynamicBarChart;
