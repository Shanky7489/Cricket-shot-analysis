import React, { useState } from "react";

const WagonWheel = ({ shots }) => {
  const fieldRadius = 150; // whole field
  const boundaryRadius = 130; // boundary rope inside field
  const center = { x: 200, y: 200 };

  const [hoveredShot, setHoveredShot] = useState(null);

  const polarToCartesian = (angle, distance) => {
    const rad = (angle - 90) * (Math.PI / 180);
    return {
      x: center.x + distance * Math.cos(rad),
      y: center.y + distance * Math.sin(rad),
    };
  };

  return (
    <div className="relative w-[400px] h-[400px]">
      <svg
        width="400"
        height="400"
        className="border bg-green-200 rounded-full"
      >
        {/* Cricket Ground Outer Circle */}
        <circle
          cx={center.x}
          cy={center.y}
          r={fieldRadius}
          fill="lightgreen"
          stroke="black"
        />

        {/* Boundary Line */}
        <circle
          cx={center.x}
          cy={center.y}
          r={boundaryRadius}
          fill="none"
          stroke="darkgreen"
          strokeWidth="3"
          strokeDasharray="6,3" // dashed line like rope
        />

        {/* Shots */}
        {shots.map((shot, index) => {
          const end = polarToCartesian(shot.angle, shot.distance);
          const color =
            shot.runType === "6"
              ? "red"
              : shot.runType === "4"
              ? "blue"
              : "black";

          return (
            <line
              key={index}
              x1={center.x}
              y1={center.y}
              x2={end.x}
              y2={end.y}
              stroke={color}
              strokeWidth="2"
              markerEnd="url(#arrowhead)"
              onMouseEnter={() =>
                setHoveredShot({ ...shot, x: end.x, y: end.y })
              }
              onMouseLeave={() => setHoveredShot(null)}
              style={{ cursor: "pointer" }}
            />
          );
        })}

        {/* Arrow marker */}
        <defs>
          <marker
            id="arrowhead"
            markerWidth="6"
            markerHeight="6"
            refX="5"
            refY="3"
            orient="auto"
            fill="black"
          >
            <path d="M0,0 L0,6 L6,3 Z" />
          </marker>
        </defs>
      </svg>

      {/* Tooltip */}
      {hoveredShot && (
        <div
          className="absolute bg-white border shadow-md text-sm p-2 rounded"
          style={{
            top: hoveredShot.y - 20,
            left: hoveredShot.x + 10,
          }}
        >
          <p>
            <b>Run:</b> {hoveredShot.runType}
          </p>
          <p>
            <b>Dir:</b> {hoveredShot.direction}
          </p>
          <p>
            <b>Dist:</b> {hoveredShot.distance}m
          </p>
        </div>
      )}
    </div>
  );
};

export default WagonWheel;
