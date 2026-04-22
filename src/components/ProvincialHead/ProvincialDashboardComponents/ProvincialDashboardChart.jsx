// RequestsChart.js
import React, { useMemo, useState } from "react";
import { MainChartCard, MainInput2 } from "../../../components";
import CalendarIcon from "../../../assets/icons/UserIcon/Calendar";
const ALL_DATA = {

  default: {
    labels: [
      "تعداد درخواست کاریابی‌های استان",
      "تعداد درخواست کاریابی‌های داخلی استان",
      "تعداد درخواست کاریابی‌های خارجی استان",
      "تعداد درخواست کاریابی‌های داخلی-فیزیکی",
      "تعداد درخواست کاریابی‌های داخلی-الکترونیکی",
      "تعداد درخواست کاریابی‌های داخلی-دریایی",
    ],
    datasets: [
      { label: "کل", data: [100, 60, 80, 45, 60, 30], backgroundColor: "#2F4858" },
      { label: "صدور", data: [85, 55, 50, 25, 40, 22], backgroundColor: "#33658A" },
      { label: "تمدید", data: [45, 35, 20, 18, 28, 15], backgroundColor: "#86BBD8" },
      { label: "لغو", data: [40, 30, 15, 20, 25, 18], backgroundColor: "#F6AE2D" },
      { label: "ابطال", data: [10, 5, 8, 7, 6, 4], backgroundColor: "#F26419" },

    ],
  },

};
const cityList = [
  {
    id: 1,
    name: 'دماوند',
  },
  {
    id: 2,
    name: 'فیروزکوه',
  },
  {
    id: 3,
    name: 'ورامین',
  },
  {
    id: 4,
    name: 'پاکدشت',
  },
]
const RequestsChart = () => {
  const [city, setCity] = useState("all");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  const { labels, datasets } = useMemo(() => {
    return ALL_DATA.default;
  }, [city, fromDate, toDate]);

  const legendItems = useMemo(
    () =>
      datasets.map((ds) => ({
        label: ds.label,
        color: ds.backgroundColor,
      })),
    [datasets]
  );

  const filters = (
    <div className="flex z940:w-full flex-wrap gap-4 z940:gap-0">
      <div className="w-[220px] z940:w-full">

        <MainInput2 label={'انتخاب شهرستان'}
          listBox={true}
          listItems={cityList}
          onChange={(item) => setCity(item)} />
      </div>

      <div className="z940:w-[49%] z940:ml-[2%] z940:mt-3 y408:w-full y408:ml-0">
        <MainInput2
          label="از تاریخ"
          date
          value={fromDate}
          onChange={(val) => setFromDate(val)}
          leftIcon={<CalendarIcon />}
        />
      </div>

      <div className="z940:w-[49%] z940:mt-3 y408:w-full">
        <MainInput2
          label="تا تاریخ"
          date
          value={toDate}
          onChange={(val) => setToDate(val)}
          leftIcon={<CalendarIcon />}
        />
      </div>
    </div>
  );

  return (
    <MainChartCard

      labels={labels}
      datasets={datasets}
      legendItems={legendItems}
      filters={filters}
      min={0}
      max={110}
      stepSize={10}
      stacked={false}
    />
  );
};

export default RequestsChart;
