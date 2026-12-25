import { useState } from "react"
import { categories, routes } from "../assets/constants"
import type { Hazard } from "../types/khmerway"
import { Icon } from "./Icon"

export function SafetyMap({
  hazards,
  onHazard,
  showRoutes = true,
  selectedRoute = 0,
  large = false,
  layer = "Standard",
  onPick,
}: {
  hazards: Hazard[]
  onHazard: (h: Hazard) => void
  showRoutes?: boolean
  selectedRoute?: number
  large?: boolean
  layer?: string
  onPick?: (x: number, y: number) => void
}) {
  const [zoom, setZoom] = useState(1)
  const [centered, setCentered] = useState(false)
  return (
    <div
      className={`map-canvas ${
        large ? "large-map" : ""
      } layer-${layer.toLowerCase().replace(" ", "-")}`}
    >
      <div
        className="map-art"
        style={{ transform: `scale(${zoom})` }}
        onClick={
          onPick
            ? (e) => {
                const r = e.currentTarget.getBoundingClientRect()
                onPick(
                  ((e.clientX - r.left) / r.width) * 100,
                  ((e.clientY - r.top) / r.height) * 100,
                )
              }
            : undefined
        }
      >
        <svg
          className="city-map"
          viewBox="0 0 1000 760"
          preserveAspectRatio="xMidYMid slice"
          aria-label="Illustrated Phnom Penh prototype map"
        >
          <defs>
            <pattern
              id="blocks"
              width="54"
              height="44"
              patternUnits="userSpaceOnUse"
              patternTransform="rotate(-13)"
            >
              <rect width="54" height="44" fill="#f3f1eb" />
              <rect x="5" y="5" width="43" height="33" rx="2" fill="#e6e5df" />
              <path
                d="M16 8h12v12H16zm17 0h12v12H33zM8 24h17v11H8zm22 0h15v11H30z"
                fill="#ecebe5"
              />
              <path d="M0 0h54M0 0v44" stroke="white" strokeWidth="5" />
            </pattern>
            <pattern
              id="smallblocks"
              width="39"
              height="32"
              patternUnits="userSpaceOnUse"
              patternTransform="rotate(27)"
            >
              <rect width="39" height="32" fill="#f0efe8" />
              <rect x="4" y="4" width="30" height="23" rx="2" fill="#e5e5dc" />
              <path d="M0 0h39M0 0v32" stroke="white" strokeWidth="4" />
            </pattern>
            <filter id="routeShadow">
              <feDropShadow dx="0" dy="2" stdDeviation="3" floodOpacity=".15" />
            </filter>
          </defs>
          <rect width="1000" height="760" fill="url(#blocks)" />
          <path
            d="M714-30C660 100 740 153 734 267S788 405 830 449 865 610 1000 628V0Z"
            fill="url(#smallblocks)"
          />
          <path
            d="M653-30C603 75 686 167 678 245S688 343 731 402 774 493 797 552 843 642 1000 680L1035 777C827 710 763 662 737 587S704 495 664 444 610 342 621 248 573 100 589-30Z"
            fill="#b5dce3"
          />
          <path
            d="M685 351c52-44 172-85 315-99v57c-132 13-232 48-286 90Z"
            fill="#b5dce3"
          />
          <path
            d="M686 351c52-44 172-85 315-99M714 399c54-42 154-77 286-90"
            stroke="#a4cdd4"
            fill="none"
            strokeWidth="2"
          />
          <path
            d="M589-30c-16 130 43 184 32 278s3 145 43 196 55 81 73 143 90 123 263 190"
            stroke="#a5cfd6"
            fill="none"
            strokeWidth="2"
          />
          <path
            d="m516 364 46-9 26 103-48 10ZM493 506l19-5 24 96-20 6ZM170 104l95-24 29 98-102 19ZM830 86l71 21-23 78-70-24Z"
            fill="#cfe1bf"
          />
          <path
            d="m562 228 25-5 22 97-27 7ZM370 563l57-14 24 83-61 16Z"
            fill="#d4e5c8"
          />
          <g stroke="#ded9c7" strokeWidth="15" fill="none">
            <path d="M-40 275 617 123M-20 560 653 400M285-30 485 790M480-30 681 790M-40 721 722 530M80-30 291 790M-20 421 636 269" />
          </g>
          <g stroke="#fffef9" strokeWidth="10" fill="none">
            <path d="M-40 275 617 123M-20 560 653 400M285-30 485 790M480-30 681 790M-40 721 722 530M80-30 291 790M-20 421 636 269" />
          </g>
          <path
            d="m650 370 80-20m-6 177 81-31"
            stroke="#e0dbc8"
            strokeWidth="15"
          />
          <path d="m650 370 80-20m-6 177 81-31" stroke="#fff" strokeWidth="9" />
          <g fill="#92988e" fontSize="11" fontFamily="Inter, sans-serif">
            <text x="117" y="246" transform="rotate(-13 117 246)">
              Russian Federation Boulevard
            </text>
            <text x="352" y="398" transform="rotate(-13 352 398)">
              Charles de Gaulle Boulevard
            </text>
            <text x="450" y="186" transform="rotate(76 450 186)">
              Monivong Boulevard
            </text>
            <text x="553" y="513" transform="rotate(76 553 513)">
              Norodom Boulevard
            </text>
            <text x="290" y="642" transform="rotate(-13 290 642)">
              Mao Tse Toung Boulevard
            </text>
            <text x="175" y="473" transform="rotate(-13 175 473)">
              Street 182
            </text>
            <text x="333" y="284" transform="rotate(-13 333 284)">
              Street 110
            </text>
            <text x="92" y="602" transform="rotate(-13 92 602)">
              Street 271
            </text>
          </g>
          <g
            fill="#677b70"
            fontSize="12"
            fontFamily="Inter, sans-serif"
            fontWeight="500"
          >
            <text x="160" y="135">
              Toul Kork
            </text>
            <text x="315" y="211">
              Daun Penh
            </text>
            <text x="290" y="520">
              Prampir Meakkakra
            </text>
            <text x="245" y="702">
              Toul Tom Poung
            </text>
            <text x="798" y="610">
              Chbar Ampov
            </text>
            <text x="781" y="155">
              Chroy Changvar
            </text>
          </g>
          <g
            fill="#7d999a"
            fontSize="12"
            fontFamily="Inter, sans-serif"
            fontStyle="italic"
          >
            <text x="665" y="165" transform="rotate(72 665 165)">
              Tonlé Sap River
            </text>
            <text x="855" y="355" transform="rotate(-17 855 355)">
              Mekong River
            </text>
          </g>
          <g fill="#728466" fontSize="10" fontFamily="Inter, sans-serif">
            <text x="532" y="393">
              Royal
            </text>
            <text x="529" y="406">
              Palace
            </text>
            <text x="512" y="571">
              Independence
            </text>
            <text x="517" y="584">
              Monument
            </text>
            <text x="356" y="612">
              Olympic
            </text>
            <text x="355" y="624">
              Stadium
            </text>
            <text x="554" y="270">
              Wat Phnom
            </text>
          </g>
          <g fill="#98b47c">
            <circle cx="568" cy="245" r="8" />
            <circle cx="525" cy="540" r="6" />
            <rect x="550" y="375" width="17" height="16" rx="2" />
          </g>
          {showRoutes && (
            <g
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              filter="url(#routeShadow)"
            >
              <path
                d="m365 451 88-21 25 99 95-23 16 65"
                stroke="white"
                strokeWidth="11"
              />
              <path
                d="m365 451 88-21 25 99 95-23 16 65"
                stroke={selectedRoute === 2 ? "#F5A623" : "#a8bec9"}
                strokeWidth="6"
                strokeDasharray={selectedRoute === 2 ? "0" : "7 8"}
              />
              <path
                d="m365 451-28-118 175-40 62 240 15 38"
                stroke="white"
                strokeWidth="12"
              />
              <path
                d="m365 451-28-118 175-40 62 240 15 38"
                stroke={selectedRoute === 1 ? "#0F56A1" : "#96b9d2"}
                strokeWidth="6"
              />
              <path
                d="m365 451-17-72 202-46 32 133-18 5 25 100"
                stroke="white"
                strokeWidth="13"
              />
              <path
                d="m365 451-17-72 202-46 32 133-18 5 25 100"
                stroke={selectedRoute === 0 ? "#158095" : "#92b9ae"}
                strokeWidth="7"
              />
              <circle
                cx="589"
                cy="571"
                r="8"
                fill="#158095"
                stroke="white"
                strokeWidth="4"
              />
            </g>
          )}
        </svg>
        {hazards
          .filter((h) => h.status !== "Resolved")
          .map((h) => (
            <button
              key={h.id}
              className={`hazard-pin ${categories[h.category].color}`}
              style={{ left: `${h.x}%`, top: `${h.y}%` }}
              onClick={(e) => {
                e.stopPropagation()
                onHazard(h)
              }}
              aria-label={`${h.title}, ${h.status}`}
            >
              <Icon name={categories[h.category].icon} size={19} />
            </button>
          ))}
        <div
          className={`user-location ${centered ? "locate-pulse" : ""}`}
          style={{ left: "36.5%", top: "59.3%" }}
        >
          <span />
        </div>
        {showRoutes && (
          <div className="map-route-label">
            <Icon name="shield" size={14} /> Safer route{" "}
            <strong>{routes[selectedRoute].time} min</strong>
          </div>
        )}
      </div>
      <div className="map-zoom">
        <button
          aria-label="Zoom in"
          onClick={() => setZoom((z) => Math.min(1.8, z + 0.15))}
        >
          <Icon name="plus" />
        </button>
        <button
          aria-label="Zoom out"
          onClick={() => setZoom((z) => Math.max(1, z - 0.15))}
        >
          <Icon name="minus" />
        </button>
      </div>
      <button
        className="locate-control"
        aria-label="Center on current location"
        onClick={() => {
          setZoom(1)
          setCentered(true)
          setTimeout(() => setCentered(false), 1800)
        }}
      >
        <Icon name="location" />
      </button>
      <div className="map-attribution">
        Illustrated map · Phnom Penh <span>Prototype, not for navigation</span>
      </div>
      <div className="map-scale">
        100 m <span />
      </div>
    </div>
  )
}
