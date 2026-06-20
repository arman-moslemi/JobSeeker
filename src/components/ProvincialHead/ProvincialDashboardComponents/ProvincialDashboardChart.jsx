import React, { useMemo } from "react";
import { MainChartCard, MainInput2 } from "../../../components";
import Date from "../../../assets/icons/UserIcon/Date";

const RequestsChart = ({ mainRole, updateFilter, provincesResData, stateCoList, filterss, data }) => {

  const { labels, datasets } = useMemo(() => {
    if (!data || !data.length) {
      return { labels: [], datasets: [] };
    }

    const datasetConfig = [
      { key: "total", label: "کل", color: "#2F4858" },
      { key: "sodoor", label: "صدور", color: "#33658A" },
      { key: "tamdid", label: "تمدید", color: "#86BBD8" },
      { key: "laghv", label: "لغو", color: "#F6AE2D" },
      { key: "ebtal", label: "ابطال", color: "#F26419" },
    ];

    return {
      labels: data.map((item) => item.type),

      datasets: datasetConfig.map((config) => ({
        label: config.label,
        backgroundColor: config.color,
        data: data.map((item) => item[config.key] ?? 0),
      })),
    };
  }, [data]);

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

      <div className="w-[180px] z940:w-full">
        <MainInput2
          label={mainRole === "setad" || mainRole === "admin" ? 'انتخاب استان' : 'انتخاب شهرستان'}
          listBox={true}
          listBoxHolder={'انتخاب کنید'}
          listItems={provincesResData}
          value={provincesResData?.find(x => x.id === filterss.city)}
          onChange={(item) => updateFilter('city', item.id)}
        />
      </div>
      {mainRole === "admin" ?
        <div className="w-[180px] z940:w-full">
          <MainInput2
            label={"انتخاب وضعیت"}
            listBox={true}
            listBoxHolder={'انتخاب کنید'}
            listItems={stateCoList}
            value={stateCoList?.find(x => x.id === filterss.stateCo)}
            onChange={(item) => updateFilter('stateCo', item.id)}
          />
        </div>
        : null}

      <div className="z940:w-[35%] z940:ml-[2%] z940:mt-3 y408:w-full y408:ml-0">
        <MainInput2
          date={true}
          leftIcon={<Date />}
          label={'از تاریخ'}
          defaultVal={filterss.fromDate}
          value={filterss.fromDate}
          onChange={(val) => updateFilter('fromDate', val)}
        />
      </div>

      <div className="z940:w-[35%] z940:mt-3 y408:w-full">
        <MainInput2
          date={true}
          leftIcon={<Date />}
          label={'تا تاریخ'}
          defaultVal={filterss.toDate}
          value={filterss.toDate}
          onChange={(val) => updateFilter('toDate', val)}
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
      max={mainRole === "setad" || mainRole === "admin" ? 4000 : 2000}
      stepSize={50}
      stacked={false}
    />

  );
};

export default RequestsChart;
