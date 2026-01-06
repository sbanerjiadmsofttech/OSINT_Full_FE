"use client";

import { useRef, useMemo } from "react";
import { motion } from "motion/react";
import DottedMap from "dotted-map";
import Image from "next/image";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const mockData = [
  // High frequency locations
  {
    start: {
      lat: 40.7128,
      lng: -74.006,
      label: "New York",
      frequency: "high",
      country: "United States",
      countryCode: "US",
      riskLevel: "high",
      accounts: [
        {
          Email: "john.doe@us.com",
          Password: "uspass123",
          Criticality: "high",
        },
      ],
    },
  },
  {
    start: {
      lat: 52.52,
      lng: 13.405,
      label: "Berlin",
      frequency: "medium",
      country: "Germany",
      countryCode: "DE",
      riskLevel: "medium",
      accounts: [
        {
          Email: "anna.schmidt@de.com",
          Password: "berlinpass456",
          Criticality: "medium",
        },
      ],
    },
  },
  {
    start: {
      lat: -23.5505,
      lng: -46.6333,
      label: "São Paulo",
      frequency: "medium",
      country: "Brazil",
      countryCode: "BR",
      riskLevel: "medium",
      accounts: [
        {
          Email: "carlos.silva@br.com",
          Password: "saopaulo789",
          Criticality: "medium",
        },
      ],
    },
  },
  {
    start: {
      lat: 28.6139,
      lng: 77.209,
      label: "New Delhi",
      frequency: "low",
      country: "India",
      countryCode: "IN",
      riskLevel: "low",
      accounts: [
        {
          Email: "priya.sharma@in.com",
          Password: "delhipass321",
          Criticality: "low",
        },
      ],
    },
  },
  {
    start: {
      lat: -33.8688,
      lng: 151.2093,
      label: "Sydney",
      frequency: "low",
      country: "Australia",
      countryCode: "AU",
      riskLevel: "low",
      accounts: [
        {
          Email: "liam.taylor@au.com",
          Password: "sydneypass654",
          Criticality: "low",
        },
      ],
    },
  },
  {
    start: {
      lat: 51.5074,
      lng: -0.1278,
      label: "London",
      frequency: "high",
    },
  },
  {
    start: {
      lat: 35.6762,
      lng: 139.6503,
      label: "Tokyo",
      frequency: "high",
    },
  },

  // Medium frequency locations
  {
    start: {
      lat: -33.8688,
      lng: 151.2093,
      label: "Sydney",
      frequency: "medium",
    },
  },
  {
    start: {
      lat: 48.8566,
      lng: 2.3522,
      label: "Paris",
      frequency: "medium",
    },
  },
  {
    start: {
      lat: 55.7558,
      lng: 37.6173,
      label: "Moscow",
      frequency: "medium",
    },
  },

  // Low frequency locations
  {
    start: {
      lat: -33.9249,
      lng: 18.4241,
      label: "Cape Town",
      frequency: "low",
    },
    end: {
      lat: 37.7749,
      lng: -122.4194,
      label: "San Francisco",
      frequency: "low",
    },
  },
];

export const WorldMapAcceternity = ({
  dots = mockData,
  showLines = false,
  frequencyColors = {
    high: "#b30000", // Red for high frequency
    medium: "#d64220", // Orange for medium frequency
    low: "#e62102", // Blue for low frequency (default)
  },
  containerClassName = "",
}) => {
  if (dots.length === 0) return null;

  const svgRef = useRef(null);
  const isLightTheme = false;

  // Create two separate maps - one for the base world and one for highlighted countries
  // const baseMap = useMemo(() => {
  //   const map = new DottedMap({ height: 100, grid: "diagonal" });
  //   return map.getSVG({
  //     radius: 0.2,
  //     color: isLightTheme ? "#5499d1" : "#5499d1",
  //     shape: "hexagon",
  //     backgroundColor: "transparent", // Make background transparent
  //     // data: [
  //     //   { lat: 40.7128, lon: -74.006, color: "#ff6347" }, // NYC
  //     //   { lat: 48.8566, lon: 2.3522, color: "#ffd700" }, // Paris
  //     // ],
  //   });
  // }, [isLightTheme]);

  // The function 'projectPoint' converts geographical coordinates (latitude and longitude)
  // into x and y coordinates on a 2D plane. This is useful for plotting points on a map.
  // The map is assumed to be 800 units wide and 400 units tall.
  // Longitude is transformed by adding 180 to shift the range from [-180, 180] to [0, 360],
  // then scaled to fit the 800-unit width.
  // Latitude is transformed by subtracting from 90 to invert the y-axis (since maps usually
  // have the origin at the top-left), then scaled to fit the 400-unit height.
  const projectPoint = (lat: number, lng: number) => {
    const x = (lng + 180) * (800 / 360);
    const y = (90 - lat) * (400 / 180);
    return { x, y };
  };

  const createCurvedPath = (
    start: { x: number; y: number },
    end: { x: number; y: number }
  ) => {
    const midX = (start.x + end.x) / 2;
    const midY = Math.min(start.y, end.y) - 50;
    return `M ${start.x} ${start.y} Q ${midX} ${midY} ${end.x} ${end.y}`;
  };

  // Get color based on frequency
  const getColorByFrequency = (frequency: string) => {
    // console.log(frequency);
    if (!frequency) return frequencyColors.low;
    return frequencyColors[frequency as keyof typeof frequencyColors];
  };

  // Extract all unique points from the dots array
  const allPoints = dots.flatMap((dot) => {
    const points = [dot.start];
    if (dot.end) points.push(dot.end);
    return points;
  });

  // console.log(
  //   "baseMap",
  //   `data:image/svg+xml;utf8,${encodeURIComponent(baseMap)}`
  // );

  return (
    <div
      className={`w-full aspect-[2/1] bg-transparent rounded-lg border border-gray-400/20 relative font-sans overflow-hidden ${containerClassName}`}
    >
      {/* Base world map layer */}
      <div className="absolute inset-0">
        <Image
          // src={`data:image/svg+xml;utf8,${encodeURIComponent(baseMap)}`}
          src="/img/world-map-dark-purple.svg"
          className="w-full pointer-events-none select-none"
          alt="world map"
          height="400"
          width="800"
          draggable={false}
          loading="lazy"
        />
      </div>

      {/* Points and labels layer */}
      <svg
        ref={svgRef}
        viewBox="0 0 800 400"
        className="w-full h-full absolute inset-0 pointer-events-none select-none"
      >
        {/* Only render paths if showLines is true */}
        {showLines &&
          dots.map((dot, i) => {
            if (!dot.end) return null; // Skip if no end point

            const startPoint = projectPoint(dot.start.lat, dot.start.lng);
            const endPoint = projectPoint(dot.end.lat, dot.end.lng);

            // Use the color of the start point for the line
            const lineColor = getColorByFrequency(dot.start.frequency);

            return (
              <g key={`path-group-${i}`}>
                <linearGradient
                  id={`path-gradient-${i}`}
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="0%"
                >
                  <stop offset="0%" stopColor="white" stopOpacity="0" />
                  <stop offset="5%" stopColor={lineColor} stopOpacity="1" />
                  <stop offset="95%" stopColor={lineColor} stopOpacity="1" />
                  <stop offset="100%" stopColor="white" stopOpacity="0" />
                </linearGradient>

                <motion.path
                  d={createCurvedPath(startPoint, endPoint)}
                  fill="none"
                  stroke={`url(#path-gradient-${i})`}
                  strokeWidth="1"
                  initial={{
                    pathLength: 0,
                  }}
                  animate={{
                    pathLength: 1,
                  }}
                  transition={{
                    duration: 1,
                    delay: 0.5 * i,
                    ease: "easeOut",
                  }}
                  key={`start-upper-${i}`}
                ></motion.path>
              </g>
            );
          })}

        {/* Render all unique points */}
        {allPoints.map((point, i) => {
          const pointColor = getColorByFrequency(point.frequency);
          // console.log(pointColor);
          const pointX = projectPoint(point.lat, point.lng).x;
          const pointY = projectPoint(point.lat, point.lng).y;

          // console.log(point.frequency);

          return (
            <g key={`point-${i}`}>
              {/* <circle
                cx={pointX - 2}
                cy={pointY + 18}
                r="3.5"
                fill={pointColor}
              /> */}
              <circle
                cx={pointX - 0}
                cy={pointY + 22}
                r="3.5"
                fill={pointColor}
                opacity="0.5"
              >
                <animate
                  attributeName="r"
                  from="3.5"
                  to="25"
                  dur="1.5s"
                  begin="0s"
                  repeatCount="indefinite"
                />
                <animate
                  attributeName="opacity"
                  from="0.3"
                  to="0"
                  dur="1.5s"
                  begin="0s"
                  repeatCount="indefinite"
                />
              </circle>

              {/* Text label with improved visibility without background box */}
              {point.label && (
                <text
                  x={pointX + 12}
                  y={pointY + 18}
                  style={{ zIndex: 100 }}
                  fontSize="14"
                  fontWeight="normal"
                  fill="#fff"
                  stroke="#000"
                  strokeWidth="3"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                  paintOrder="stroke"
                >
                  {point.label}
                </text>
              )}

              {/* Text label with improved visibility without background box */}

              {/* {point.ip && (
                <text
                  x={pointX + 12}
                  y={pointY + 30}
                  zIndex="900"
                  fontSize="10"
                  fontWeight="normal"
                  fill="#fff"
                  stroke="#000"
                  strokeWidth="3"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                  paintOrder="stroke"
                  cursor="pointer"
                >
                  ({point.ip})
                </text>
              )} */}
              <path
                d="M12 2C8.13 2 5 5.13 5 9c0 1.74.5 3.37 1.41 4.84.95 1.54 2.2 2.86 3.16 4.4.47.75.81 1.45 1.17 2.26.26.55.47 1.5 1.26 1.5s1-.95 1.25-1.5c.37-.81.7-1.51 1.17-2.26.96-1.53 2.21-2.85 3.16-4.4C18.5 12.37 19 10.74 19 9c0-3.87-3.13-7-7-7zm0 9.75a2.5 2.5 0 0 1 0-5 2.5 2.5 0 0 1 0 5z"
                fill={pointColor}
                transform={`translate(${pointX - 12}, ${pointY + 0})`}
              />
            </g>
          );
        })}
      </svg>

      {/* Legend */}
      {/* <div className="absolute bottom-2 right-2 bg-white/80 p-2 rounded-md text-xs flex flex-col gap-1">
        <div className="flex items-center gap-2">
          <div
            className="w-3 h-3 rounded-full"
            style={{ backgroundColor: frequencyColors.high }}
          ></div>
          <span className="text-gray-800">High Frequency</span>
        </div>
        <div className="flex items-center gap-2">
          <div
            className="w-3 h-3 rounded-full"
            style={{ backgroundColor: frequencyColors.medium }}
          ></div>
          <span className="text-gray-800">Medium Frequency</span>
        </div>
        <div className="flex items-center gap-2">
          <div
            className="w-3 h-3 rounded-full"
            style={{ backgroundColor: frequencyColors.low }}
          ></div>
          <span className="text-gray-800">Low Frequency</span>
        </div>
        {highlightedCountries.length > 0 && (
          <div className="flex items-center gap-2 mt-1 pt-1 border-t border-gray-300">
            <div
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: highlightColor }}
            ></div>
            <span className="text-gray-800">Highlighted Countries</span>
          </div>
        )}
      </div> */}
    </div>
  );
};
