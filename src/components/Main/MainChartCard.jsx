// ChartCard.js
import React from "react";
import { MainDynamicBarChart } from "../../components";


const MainChartCard = ({
  labels,
  filterss,
  mainRole,
  datasets,
  title,
  legendItems,
  filters,
  ...chartProps
}) => {
  return (
    <div className="chart-card" dir="rtl">
      <div className="chart-card__top">
        <div className="chart-card__filters z940:w-full z940:mb-4 font-IRANYekanMedium">{filters}</div>
        {mainRole === "admin" && (!filterss.role || !filterss.province) ? null :
          <div className="chart-card__legend">
            {legendItems?.map((item) => (
              <div key={item.label} className="chart-card__legend-item">
                <span
                  className="chart-card__legend-color"
                  style={{ backgroundColor: item.color }}
                />
                <span className="font-IRANYekanBold text-[14px]">{item.label}</span>
              </div>
            ))}
          </div>
        }



      </div>
      {mainRole === "admin" && (!filterss.role || !filterss.province) ? null :
        <div className="chart-card__body overflow-x-auto">

          <div className="min-w-[720px]">
            <MainDynamicBarChart
              labels={labels}
              datasets={datasets}
              title={title}
              showLegend={false}
              {...chartProps}
            />
          </div>

        </div>
      }
    </div>
  );
};

export default MainChartCard;
