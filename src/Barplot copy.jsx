import { useEffect, useState } from "react";
import { scaleBand, scaleLinear, max } from "d3";

const Barplot = ({
  data,
  width,
  height,
  barColor,
  barHighlightColor,
  gridColor,
  tickColor,
}) => {
  const margin = {
    top: 50,
    right: 25,
    bottom: 0,
    left: 6,
  };

  const innerWidth = width - margin.left - margin.right;
  const innerHeight = height - margin.top - margin.bottom;

  const [hoveredName, setHoveredName] = useState(null);
  const [animateIn, setAnimateIn] = useState(false);
  const [tooltip, setTooltip] = useState({
    visible: false,
    x: 0,
    y: 0,
    name: "",
    count: 0,
  });

  useEffect(() => {
    const id = requestAnimationFrame(() => setAnimateIn(true));
    return () => cancelAnimationFrame(id);
  }, []);

  const maxCount = max(data, (d) => d.count) + 1 || 0;

  const yScale = scaleBand()
    .domain(data.map((d) => d.name))
    .range([0, innerHeight])
    .padding(0.3);

  const xScale = scaleLinear().domain([0, maxCount]).range([0, innerWidth]);

  const ticks = xScale.ticks(10);

  const handleMouseEnter = (event, d) => {
    setHoveredName(d.name);
    setTooltip({
      visible: true,
      x: event.clientX,
      y: event.clientY,
      name: d.name,
      count: d.count,
    });
  };

  const handleMouseMove = (event, d) => {
    setTooltip({
      visible: true,
      x: event.clientX,
      y: event.clientY,
      name: d.name,
      count: d.count,
    });
  };

  const handleMouseLeave = () => {
    setHoveredName(null);
    setTooltip((prev) => ({
      ...prev,
      visible: false,
    }));
  };

  /* Vertical grid lines in grey and behind the bars */
  const verticalGridLines = ticks.map((tick, i) => (
    <line
      key={i}
      x1={xScale(tick)}
      x2={xScale(tick)}
      y1={0}
      y2={innerHeight}
      stroke={gridColor}
      strokeWidth={2}
      opacity={tick < 5 ? 0 : 1}
    />
  ));

  /* First vertical grid line in black and above the bars */
  const firstVerticalGridLine = ticks.map((tick, i) => (
    <line
      key={i}
      x1={xScale(tick)}
      x2={xScale(tick)}
      y1={0}
      y2={innerHeight}
      stroke={tickColor}
      strokeWidth={2}
      opacity={tick < 5 ? 1 : 0}
    />
  ));

  /* x-axis tick labels */
  const xAxisTickLabels = ticks.map((tick, i) => (
    <text
      key={i}
      x={xScale(tick)}
      y={-8}
      textAnchor="middle"
      fontSize={20}
      fill={tickColor}
    >
      {tick}
    </text>
  ));

  /* Bars */
  const allBars = data.map((d) => {
    const animatedWidth = animateIn ? xScale(d.count) : 0;
    const isHovered = hoveredName === d.name;

    return (
      <g
        key={d.name}
        onMouseEnter={(event) => handleMouseEnter(event, d)}
        onMouseMove={(event) => handleMouseMove(event, d)}
        onMouseLeave={handleMouseLeave}
        style={{ cursor: "pointer" }}
      >

        {/* Bars */}
        <rect
          x={0}
          y={yScale(d.name)}
          width={animatedWidth}
          height={yScale.bandwidth()}
          fill={isHovered ? barHighlightColor : barColor}
          opacity={
            hoveredName
              ? isHovered
                ? 1
                : 0.4 // fade non-hovered bars
              : 1
          }
          style={{
            transition:
              "width 0.8s ease, fill 0.2s ease, opacity 0.2s ease, transform 0.2s ease",
            transform: isHovered ? "scaleY(1.08)" : "scaleY(1)",
            transformOrigin: "center",
            transformBox: "fill-box",
          }}
        />

        {/* White space behind bar labels */}
        <rect
          x={d.count >= 9 ? xScale(ticks[0]) : xScale(d.count)}
          y={yScale(d.name) + yScale.bandwidth() / 2}
          textAnchor="start"
          dominantBaseline="middle"
          dx="0.3em"
          style={{
            fontSize: isHovered ? 21.5 : 20,
            fill: d.count >= 9 ? "white" : barColor,
            opacity: hoveredName
              ? isHovered
                ? 1
                : 0.5 // fade non-hovered labels
              : 1,
            fontWeight: isHovered ? 600 : 400,
            transition:
              "font-size 0.2s ease, fill 0.2s ease, opacity 0.2s ease, font-weight 0.2s ease",
          }}
        />

        {/* Bar labels */}
        <text
          x={d.count >= 9 ? xScale(ticks[0]) : xScale(d.count)}
          y={yScale(d.name) + yScale.bandwidth() / 2}
          textAnchor="start"
          dominantBaseline="middle"
          dx="0.3em"
          style={{
            fontSize: isHovered ? 21.5 : 20,
            fill: d.count >= 9 ? "white" : barColor,
            opacity: hoveredName
              ? isHovered
                ? 1
                : 0.5 // fade non-hovered labels
              : 1,
            fontWeight: isHovered ? 600 : 400,
            transition:
              "font-size 0.2s ease, fill 0.2s ease, opacity 0.2s ease, font-weight 0.2s ease",
          }}
        >
          {d.name}
        </text>
      </g>
    );
  });

  return (
    <div className="chart-wrapper">
      <svg width="100%" height="auto" viewBox={`0 0 ${width} ${height}`}>
        <g transform={`translate(${margin.left}, ${margin.top})`}>
          {verticalGridLines}
          {xAxisTickLabels}
          {allBars}
          {firstVerticalGridLine}
        </g>
      </svg>

      {tooltip.visible && (
        <div
          style={{
            position: "fixed",
            left: tooltip.x + 12,
            top: tooltip.y + 12,
            background: "rgba(240, 240, 240, 0.85)",
            color: barHighlightColor,
            padding: "8px 10px",
            borderRadius: "8px",
            fontSize: "12px",
            lineHeight: 1.4,
            pointerEvents: "none",
            boxShadow: "0 4px 14px rgba(0, 0, 0, 0.15)",
            zIndex: 1000,
            whiteSpace: "nowrap",
          }}
        >
          <div>
            <strong>{tooltip.name}</strong>
          </div>
          <div>{tooltip.count} Infections</div>
        </div>
      )}
    </div>
  );
};

export default Barplot;
