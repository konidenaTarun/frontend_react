import React, { useState } from "react";
import "./App.css";
import ReactApexChart from "react-apexcharts";
import { FaChartLine, FaUsers, FaCog, FaHome } from "react-icons/fa";

function App() {
  // Line Chart
  const [lineChart] = useState({
    series: [{ name: "Students", data: [100, 200, 520, 500, 660] }],
    options: {
      chart: { type: "line", zoom: { enabled: false } },
      dataLabels: { enabled: false },
      stroke: { curve: "smooth", width: 3 },
      title: { text: "Growth of Students", align: "center" },
      xaxis: { categories: ["2021", "2022", "2023", "2024", "2025"] },
    },
  });

  // Bar Chart
  const [barChart] = useState({
    series: [{ data: [120, 90, 190, 100, 50, 90] }],
    options: {
      chart: { type: "bar" },
      plotOptions: { bar: { borderRadius: 4, horizontal: true } },
      dataLabels: { enabled: false },
      title: { text: "Technology Strength", align: "center" },
      xaxis: {
        categories: ["DS", "Flutter", "FSD", "AWS", "SERVICENOW", "PEGA"],
      },
    },
  });

  // Radial Chart
  // Radial Chart (Fixed)
const [radialChart] = useState({
  series: [76, 67, 61, 90],
  options: {
    chart: {
      type: "radialBar",
    },
    plotOptions: {
      radialBar: {
        startAngle: 0,
        endAngle: 270,
        hollow: {
          margin: 5,
          size: "30%",
          background: "transparent",
        },
        track: {
          show: true,
          background: "#f0f0f0",
          strokeWidth: "100%",
          opacity: 1,
          margin: 5, // space between rings
        },
        dataLabels: {
          name: {
            show: true,
            fontSize: "14px",
          },
          value: {
            show: true,
            fontSize: "14px",
            formatter: function (val) {
              return val + "%";
            },
          },
          total: {
            show: true,
            label: "Avg",
            formatter: function (w) {
              const avg =
                w.globals.series.reduce((a, b) => a + b, 0) /
                w.globals.series.length;
              return avg.toFixed(1) + "%";
            },
          },
        },
      },
    },
    colors: ["#1ab7ea", "#0084ff", "#39539E", "#0077B5"],
    labels: ["CSE", "AIML", "DS", "IT"],
    legend: {
      show: true,
      floating: true,
      fontSize: "16px",
      position: "left",
      offsetX: 160,
      offsetY: 15,
      labels: {
        useSeriesColors: true,
      },
      markers: {
        size: 0,
      },
      formatter: function (seriesName, opts) {
        return (
          seriesName + ":  " + opts.w.globals.series[opts.seriesIndex] + "%"
        );
      },
      itemMargin: {
        vertical: 3,
      },
    },
    title: {
      text: "Department Performance",
      align: "center",
    },
    responsive: [
      {
        breakpoint: 480,
        options: {
          legend: {
            show: false,
          },
        },
      },
    ],
  },
});

  // Mixed Chart
  const [mixedChart] = useState({
    series: [
      { name: "TEAM A", type: "area", data: [44, 55, 31, 47, 31, 43, 26, 41, 31, 47, 33] },
      { name: "TEAM B", type: "line", data: [55, 69, 45, 61, 43, 54, 37, 52, 44, 61, 43] },
    ],
    options: {
      chart: { type: "line" },
      stroke: { curve: "smooth" },
      fill: { type: "solid", opacity: [0.35, 1] },
      yaxis: [
        { title: { text: "Team A" } },
        { opposite: true, title: { text: "Team B" } },
      ],
      tooltip: {
        shared: true,
        intersect: false,
        y: {
          formatter: (y) => (typeof y !== "undefined" ? `${y.toFixed(0)} points` : y),
        },
      },
      title: { text: "Team Performance Comparison", align: "center" },
    },
  });

  return (
    <div className="main-container">
      {/* Sidebar */}
      <aside className="sidebar">
        <h2 className="logo">DriveReady</h2>
        <ul>
          <li><FaHome /> Dashboard</li>
          <li><FaChartLine /> Analytics</li>
          <li><FaUsers /> Students</li>
          <li><FaCog /> Settings</li>
        </ul>
      </aside>

      {/* Content Area */}
      <div className="content">
        {/* Navbar */}
        <nav className="navbar">
          <h1>📊 DriveReady Analytics Dashboard</h1>
          <div className="profile">
            
           
          </div>
        </nav>

        {/* Charts Section */}
        <div className="dashboard">
          <div className="chart-row">
            <div className="chart-card">
              <ReactApexChart options={lineChart.options} series={lineChart.series} type="line" height={350} />
            </div>
            <div className="chart-card">
              <ReactApexChart options={barChart.options} series={barChart.series} type="bar" height={350} />
            </div>
            <div className="chart-card">
              <ReactApexChart options={radialChart.options} series={radialChart.series} type="radialBar" height={350} />
            </div>
            <div className="chart-card">
              <ReactApexChart options={mixedChart.options} series={mixedChart.series} type="line" height={350} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
