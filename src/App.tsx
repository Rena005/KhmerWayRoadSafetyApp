import { useEffect, useRef, useState, type ReactNode } from "react"

type IconName = "home" | "map" | "route" | "plus" | "bookmark" | "user" | "bell" | "search" | "chevron" | "arrow" | "close" | "shield" | "drop" | "road" | "moon" | "warning" | "construction" | "location" | "layers" | "minus" | "check" | "clock" | "people" | "spark" | "send" | "help" | "settings" | "logout" | "car" | "bike" | "walk" | "upload" | "camera" | "heart" | "chart" | "globe" | "external" | "mic" | "share" | "trash"
function Icon({
  name,
  size = 20,
  ...props
}: {
  name: IconName
  size?: number
  className?: string
}) {
  const paths: Record<IconName, ReactNode> = {
    home: (
      <>
        <path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1Z" />
      </>
    ),
    map: (
      <>
        <path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3Z" />
        <path d="M9 3v15M15 6v15" />
      </>
    ),
    route: (
      <>
        <circle cx="6" cy="5" r="2" />
        <circle cx="18" cy="19" r="2" />
        <path d="M8 5h7a4 4 0 0 1 0 8H9a3 3 0 0 0 0 6h7" />
      </>
    ),
    plus: <path d="M12 5v14M5 12h14" />,
    minus: <path d="M5 12h14" />,
    bookmark: <path d="M6 3h12v18l-6-4-6 4Z" />,
    user: (
      <>
        <circle cx="12" cy="8" r="4" />
        <path d="M4 21v-2a8 8 0 0 1 16 0v2" />
      </>
    ),
    bell: (
      <>
        <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4" />
      </>
    ),
    search: (
      <>
        <circle cx="10.5" cy="10.5" r="6.5" />
        <path d="m16 16 5 5" />
      </>
    ),
    chevron: <path d="m9 5 7 7-7 7" />,
    arrow: <path d="M4 12h16m-6-6 6 6-6 6" />,
    close: <path d="m6 6 12 12M6 18 18 6" />,
    shield: (
      <>
        <path d="m12 3 8 3v6c0 5-8 9-8 9s-8-4-8-9V6Z" />
        <path d="m8 12 3 3 5-6" />
      </>
    ),
    drop: <path d="M12 2S5 10 5 15a7 7 0 0 0 14 0c0-5-7-13-7-13Z" />,
    road: (
      <>
        <path d="m6 3-4 18M18 3l4 18M12 3v4m0 3v4m0 3v4" />
      </>
    ),
    moon: <path d="M20 14A8.5 8.5 0 0 1 10 4a8.5 8.5 0 1 0 10 10Z" />,
    warning: (
      <>
        <path d="m12 3 10 18H2Z" />
        <path d="M12 9v5m0 3v.1" />
      </>
    ),
    construction: (
      <>
        <path d="M3 6h18v8H3zM6 14v7m12-7v7M5 6l6 8m1-8 6 8" />
      </>
    ),
    location: (
      <>
        <path d="m21 3-7 18-3-8-8-3Z" />
      </>
    ),
    layers: (
      <>
        <path d="m12 3 10 5-10 5L2 8ZM2 12l10 5 10-5M2 16l10 5 10-5" />
      </>
    ),
    check: <path d="m5 12 4 4L19 6" />,
    clock: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </>
    ),
    people: (
      <>
        <circle cx="9" cy="7" r="3" />
        <path d="M2 21v-3a7 7 0 0 1 14 0v3M16 4a3 3 0 0 1 0 6m2 4a5 5 0 0 1 4 5v2" />
      </>
    ),
    spark: (
      <>
        <path d="m12 3 2.4 6.6L21 12l-6.6 2.4L12 21l-2.4-6.6L3 12l6.6-2.4Z" />
        <path d="M20 2v4m-2-2h4" />
      </>
    ),
    send: (
      <>
        <path d="m22 2-7 20-4-9-9-4Z" />
        <path d="m11 13 6-6" />
      </>
    ),
    help: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M9 9a3 3 0 1 1 4 3c-1 .5-1 1-1 2m0 3v.1" />
      </>
    ),
    settings: (
      <>
        <path d="m10 3-1 3-3 1-3 3 2 2-1 4 4 1 2 4 3-2 4 1 1-4 3-2-2-3 1-4-4-1-2-3Z" />
        <circle cx="12" cy="12" r="3" />
      </>
    ),
    logout: (
      <>
        <path d="M9 4H4v16h5m5-13 5 5-5 5m-6-5h11" />
      </>
    ),
    car: (
      <>
        <path d="m4 10 2-6h12l2 6v9h-3v-3H7v3H4ZM4 10h16M7 13h1m8 0h1" />
      </>
    ),
    bike: (
      <>
        <circle cx="5" cy="17" r="4" />
        <circle cx="19" cy="17" r="4" />
        <path d="m5 17 5-10 9 10H5l8-10m-5 0h5m2-4h3l1 5" />
      </>
    ),
    walk: (
      <>
        <circle cx="14" cy="4" r="2" />
        <path d="m10 21 3-7-3-5-3 4H4m6-4 4-1 3 5h4m-8 1 5 7" />
      </>
    ),
    upload: (
      <>
        <path d="M4 16v5h16v-5M12 16V3m-5 5 5-5 5 5" />
      </>
    ),
    camera: (
      <>
        <path d="M3 7h5l2-3h4l2 3h5v14H3Z" />
        <circle cx="12" cy="13" r="4" />
      </>
    ),
    heart: (
      <path d="M12 21S2 14 2 8a5 5 0 0 1 10-1 5 5 0 0 1 10 1c0 6-10 13-10 13Z" />
    ),
    chart: (
      <>
        <path d="M3 3v18h18M7 16v-5m5 5V6m5 10v-8" />
      </>
    ),
    globe: (
      <>
        <circle cx="12" cy="12" r="9" />
        <ellipse cx="12" cy="12" rx="4" ry="9" />
        <path d="M3 12h18" />
      </>
    ),
    external: (
      <>
        <path d="M14 3h7v7m0-7L10 14M10 3H3v18h18v-7" />
      </>
    ),
    mic: (
      <>
        <rect x="9" y="2" width="6" height="12" rx="3" />
        <path d="M5 10v2a7 7 0 0 0 14 0v-2M12 19v3m-4 0h8" />
      </>
    ),
    share: (
      <>
        <circle cx="18" cy="4" r="3" />
        <circle cx="6" cy="12" r="3" />
        <circle cx="18" cy="20" r="3" />
        <path d="m9 10 6-4M9 14l6 4" />
      </>
    ),
    trash: (
      <>
        <path d="M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7" />
      </>
    ),
  }
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      {paths[name]}
    </svg>
  )
}

const categories: {
  name: string
  icon: IconName
  color: string
}[] = [
  { name: "Flooding", icon: "drop", color: "blue" },
  { name: "Road damage", icon: "road", color: "orange" },
  { name: "Poor lighting", icon: "moon", color: "navy" },
  { name: "Accident", icon: "warning", color: "red" },
  { name: "Unsafe area", icon: "shield", color: "red" },
  { name: "Construction", icon: "construction", color: "orange" },
  { name: "Blocked road", icon: "road", color: "orange" },
  { name: "Other hazard", icon: "warning", color: "navy" },
]
type Hazard = {
  id: string
  title: string
  location: string
  category: number
  distance: string
  time: string
  severity: string
  confirmations: number
  status: string
  x: number
  y: number
  own?: boolean
  description?: string
  notes?: string
  observedAt?: string
  accessible?: string
  evidence?: {
    url: string
    type: string
  }[]
}
const initialHazards: Hazard[] = [
  {
    id: "KW-2041",
    title: "Flooded road",
    location: "Street 163, Russian Market",
    category: 0,
    distance: "0.8 km",
    time: "10 min ago",
    severity: "High",
    confirmations: 12,
    status: "Confirmed",
    x: 44,
    y: 70,
  },
  {
    id: "KW-2040",
    title: "Road damage ahead",
    location: "Street 289, Toul Kork",
    category: 1,
    distance: "1.2 km",
    time: "25 min ago",
    severity: "Medium",
    confirmations: 8,
    status: "Confirmed",
    x: 28,
    y: 39,
  },
  {
    id: "KW-2039",
    title: "Poor street lighting",
    location: "Chbar Ampov, National Road 1",
    category: 2,
    distance: "2.4 km",
    time: "1 hour ago",
    severity: "Low",
    confirmations: 5,
    status: "Pending",
    x: 72,
    y: 76,
  },
  {
    id: "KW-2038",
    title: "Road construction",
    location: "Monivong Boulevard",
    category: 5,
    distance: "1.6 km",
    time: "35 min ago",
    severity: "Medium",
    confirmations: 4,
    status: "Pending",
    x: 52,
    y: 35,
  },
]
const routes = [
  {
    name: "Safest route",
    score: 95,
    time: 25,
    distance: "8.2",
    hazards: 0,
    color: "teal",
    description: "Good road conditions",
    via: "via Norodom Boulevard",
  },
  {
    name: "Balanced route",
    score: 82,
    time: 18,
    distance: "6.5",
    hazards: 2,
    color: "blue",
    description: "Mostly good conditions",
    via: "via Monivong Boulevard",
  },
  {
    name: "Fastest route",
    score: 58,
    time: 14,
    distance: "5.1",
    hazards: 4,
    color: "orange",
    description: "Caution required",
    via: "via Street 163",
  },
]
const floodPhoto =
  "https://images.unsplash.com/photo-1657069345471-c54f2432b79c?auto=format&fit=crop&w=800&q=80"
const destinations = [
  "Royal Palace, Phnom Penh",
  "Toul Kork, Phnom Penh",
  "AEON Mall Phnom Penh",
  "Russian Market, Phnom Penh",
  "Phnom Penh International Airport",
]

function Brand({ small = false }: { small?: boolean }) {
  const [imageFailed, setImageFailed] = useState(false)
  return (
    <div
      className={`brand relative !block aspect-[3.2/1] shrink-0 overflow-hidden rounded-md bg-white ${
        small ? "w-[clamp(128px,38vw,180px)]" : "w-full max-w-[200px]"
      }`}
    >
      {imageFailed ? (
        <div className="flex h-full items-center justify-center gap-2 text-navy">
          <Icon name="shield" size={24} />
          <span className="text-sm font-bold">KhmerWay</span>
        </div>
      ) : (
        <img
          src="/images/khmerway-official-logo.webp"
          alt="KhmerWay — Safer Routes. A Safer You."
          className="absolute left-[-8%] top-[-49%] w-[116%] max-w-none"
          onError={() => setImageFailed(true)}
        />
      )}
    </div>
  )
}

function SafetyMap({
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

function App() {
  const [tab, setTab] = useState("Home")
  const [language, setLanguage] = useState("EN")
  const [hazards, setHazards] = useState(initialHazards)
  const [modal, setModal] = useState<string | null>(null)
  const [activeHazard, setActiveHazard] = useState<Hazard | null>(null)
  const [filter, setFilter] = useState("All reports")
  const [layer, setLayer] = useState("Standard")
  const [layersOpen, setLayersOpen] = useState(false)
  const [showHazards, setShowHazards] = useState(true)
  const [showRoutes, setShowRoutes] = useState(true)
  const [selectedRoute, setSelectedRoute] = useState(0)
  const [destination, setDestination] = useState("")
  const [start, setStart] = useState("Your current location")
  const [searchOpen, setSearchOpen] = useState(false)
  const [travel, setTravel] = useState("Motorcycle")
  const [navigating, setNavigating] = useState(false)
  const [saved, setSaved] = useState<string[]>(["Home", "Work"])
  const [toast, setToast] = useState("")
  const [step, setStep] = useState(1)
  const [reportCategory, setReportCategory] = useState<number | null>(null)
  const [reportLocation, setReportLocation] = useState("Street 163, Phnom Penh")
  const [pickedPoint, setPickedPoint] = useState({ x: 48, y: 50 })
  const [description, setDescription] = useState("")
  const [reportNotes, setReportNotes] = useState("")
  const [reportDate, setReportDate] = useState(
    new Date(Date.now() - new Date().getTimezoneOffset() * 60000)
      .toISOString()
      .slice(0, 16),
  )
  const [severity, setSeverity] = useState("Medium")
  const [accessible, setAccessible] = useState("Yes, with caution")
  const [photos, setPhotos] = useState<{
    url: string
    type: string
  }[]>([])
  const [reportId, setReportId] = useState("")
  const [assistant, setAssistant] = useState(false)
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: "Hi, I’m your KhmerWay Assistant. I can explain the demo road reports, help plan a safer route, or guide you through reporting a hazard. What can I help with?",
    },
  ])
  const [chatText, setChatText] = useState("")
  const [profileName, setProfileName] = useState("Sok Dara")
  const [profileEmail, setProfileEmail] = useState("dara.sok@example.com")
  const [profileLocation, setProfileLocation] = useState("Phnom Penh, Cambodia")
  const [notificationRead, setNotificationRead] = useState<string[]>([])
  const [confirmedReports, setConfirmedReports] = useState<string[]>([])
  const [deletedNotifications, setDeletedNotifications] = useState<string[]>([])
  const [noticeSettings, setNoticeSettings] = useState({
    nearby: true,
    routes: true,
    community: true,
  })
  const [adminFilter, setAdminFilter] = useState("All")
  const [authMode, setAuthMode] = useState("Login")
  const [authError, setAuthError] = useState("")
  const [comment, setComment] = useState("")
  const [comments, setComments] = useState<string[]>([])
  const fileInput = useRef<HTMLInputElement>(null)
  const modalRef = useRef<HTMLElement>(null)
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  useEffect(() => {
    if (!modal) return
    const previousFocus = document.activeElement as HTMLElement | null
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    modalRef.current
      ?.querySelector<HTMLElement>("button, input, select, textarea")
      ?.focus()
    function handleKey(event: KeyboardEvent) {
      if (event.key === "Escape") setModal(null)
      if (event.key !== "Tab") return
      const elements = Array.from(
        modalRef.current?.querySelectorAll<HTMLElement>(
          'button:not(:disabled), input:not([type="hidden"]), select, textarea, [tabindex="0"]',
        ) ?? [],
      ).filter((element) => element.getClientRects().length > 0)
      const first = elements[0]
      const last = elements[elements.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last?.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first?.focus()
      }
    }
    document.addEventListener("keydown", handleKey)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener("keydown", handleKey)
      previousFocus?.focus()
    }
  }, [modal])
  function notify(message: string) {
    setToast(message)
    if (toastTimer.current) clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToast(""), 4200)
  }
  function openReport() {
    setStep(1)
    setReportCategory(null)
    setDescription("")
    setReportNotes("")
    setSeverity("Medium")
    setAccessible("Yes, with caution")
    setReportDate(
      new Date(Date.now() - new Date().getTimezoneOffset() * 60000)
        .toISOString()
        .slice(0, 16),
    )
    setPhotos([])
    setModal("report")
  }
  function go(next: string) {
    if (next === "Report") openReport()
    else {
      setTab(next)
      setSearchOpen(false)
    }
  }
  function chooseDestination(value: string) {
    setDestination(value)
    setSearchOpen(false)
    setModal("routes")
  }
  function openHazard(h: Hazard) {
    setActiveHazard(h)
    setComments([])
    setModal("hazard")
  }
  function updateHazard(status: string) {
    if (!activeHazard) return
    const updated = {
      ...activeHazard,
      status,
      confirmations:
        status === "Confirmed"
          ? activeHazard.confirmations + 1
          : activeHazard.confirmations,
    }
    setHazards((old) => old.map((h) => (h.id === updated.id ? updated : h)))
    setActiveHazard(updated)
    notify(
      status === "Resolved"
        ? "Resolution recorded in this demo. Thank you for the update."
        : "Your community confirmation was added.",
    )
  }
  function submitReport() {
    const id = `KW-${2042 + hazards.length - 4}`
    const newHazard = {
      id,
      title: categories[reportCategory ?? 0].name,
      location: reportLocation,
      category: reportCategory ?? 0,
      distance: "Nearby",
      time: "Just now",
      severity,
      confirmations: 0,
      status: "Pending",
      own: true,
      description,
      notes: reportNotes,
      observedAt: reportDate,
      accessible,
      evidence: photos,
      ...pickedPoint,
    }
    setHazards((old) => [newHazard, ...old])
    setReportId(id)
    setStep(6)
  }
  function sendMessage(text: string) {
    if (!text.trim()) return
    const lower = text.toLowerCase()
    const response = lower.includes("report")
      ? "To report a hazard, tap the blue Report a hazard button. Select a category, confirm the location, add evidence, and submit. New reports remain Pending until reviewed."
      : lower.includes("route") ||
          lower.includes("safe") ||
          lower.includes("kork")
        ? "In this prototype, Toul Kork has a confirmed road-damage report (25 minutes ago) and a pending lighting report nearby. The safer route scores 95/100 and avoids these demo hazards. This is a simulated recommendation, not a guarantee of safety."
        : "Our demo currently shows 4 sample road reports around Phnom Penh. Confirmed community reports and pending reports are labeled separately. Check timestamps, stay alert, and do not interact with the app while driving."
    setMessages((old) => [
      ...old,
      { role: "user", text },
      { role: "assistant", text: response },
    ])
    setChatText("")
  }
  const shownHazards = hazards.filter(
    (h) =>
      h.status !== "Resolved" &&
      (filter === "All reports" || categories[h.category].name === filter),
  )
  const navItems: {
    label: string
    kh: string
    icon: IconName
  }[] = [
    { label: "Home", kh: "ទំព័រដើម", icon: "home" },
    { label: "Explore", kh: "រុករក", icon: "map" },
    { label: "Routes", kh: "ផ្លូវធ្វើដំណើរ", icon: "route" },
    { label: "Saved", kh: "បានរក្សាទុក", icon: "bookmark" },
    { label: "Profile", kh: "ប្រវត្តិរូប", icon: "user" },
  ]
  const activeCount = hazards.filter(
    (h) => h.status !== "Resolved" && h.status !== "Rejected",
  ).length

  const reportList = (compact = false) => {
    const reports =
      modal === "my-reports"
        ? hazards.filter(
            (h) =>
              h.own &&
              (filter === "All reports" ||
                categories[h.category].name === filter),
          )
        : shownHazards
    return (
      <div className={compact ? "hazard-list compact" : "hazard-list"}>
        {reports.length ? (
          reports.map((h) => (
            <button
              className="hazard-card"
              key={h.id}
              onClick={() => openHazard(h)}
            >
              <span className={`category-icon ${categories[h.category].color}`}>
                <Icon name={categories[h.category].icon} />
              </span>
              <div className="hazard-card-content">
                <div className="hazard-title">
                  <strong>{h.title}</strong>
                  <span className={`severity ${h.severity.toLowerCase()}`}>
                    {h.severity}
                  </span>
                </div>
                <p>{h.location}</p>
                <div className="hazard-meta">
                  <span>{h.distance} away</span>
                  <i />
                  {h.time}
                </div>
                <div className="hazard-bottom">
                  <span className={`verification ${h.status.toLowerCase()}`}>
                    <Icon
                      name={h.status === "Confirmed" ? "shield" : "clock"}
                      size={12}
                    />
                    {h.status}
                  </span>
                  <span>
                    <Icon name="people" size={13} />
                    {h.confirmations} confirmations
                  </span>
                </div>
              </div>
              {!compact && <Icon name="chevron" size={16} />}
            </button>
          ))
        ) : (
          <div className="empty-state">
            <Icon name="shield" size={36} />
            <h3>No reports in this category</h3>
            <p>
              No matching demo reports. This does not mean the road is free of
              hazards.
            </p>
            <button
              className="text-button"
              onClick={() => setFilter("All reports")}
            >
              Show all reports
            </button>
          </div>
        )}
      </div>
    )
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <Brand />
        <div className="workspace-label">YOUR SAFETY COMPANION</div>
        <nav>
          {navItems.map((item) => (
            <button
              key={item.label}
              className={`nav-item ${tab === item.label ? "active" : ""}`}
              onClick={() =>
                item.label === "Routes" ? setModal("routes") : go(item.label)
              }
            >
              <Icon name={item.icon} />
              <span>
                {language === "KH"
                  ? item.kh
                  : item.label === "Routes"
                    ? "Safer routes"
                    : item.label === "Home"
                      ? "Overview"
                      : item.label === "Explore"
                        ? "Explore map"
                        : item.label === "Saved"
                          ? "Saved places"
                          : "My profile"}
              </span>
              {item.label === "Home" && <span className="nav-active-dot" />}
            </button>
          ))}
        </nav>
        <button className="report-sidebar" onClick={openReport}>
          <Icon name="plus" size={20} />
          Report a hazard
        </button>
        <div className="sidebar-community">
          <div className="community-icon">
            <Icon name="shield" size={25} />
            <span />
          </div>
          <h3>Safer roads. Together.</h3>
          <p>
            A little awareness makes a<br />
            big difference.
          </p>
          <div className="avatar-stack">
            <span>SK</span>
            <span>ML</span>
            <span>VD</span>
            <span>+2k</span>
          </div>
          <small>Powered by our community</small>
          <button onClick={() => setModal("community")}>
            Meet the community <Icon name="arrow" size={14} />
          </button>
        </div>
        <div className="sidebar-bottom">
          <button onClick={() => setModal("help")}>
            <Icon name="help" size={18} />
            Help & support
            <Icon name="external" size={14} />
          </button>
          <button onClick={() => setTab("Admin")}>
            <Icon name="chart" size={18} />
            Admin workspace
          </button>
          <div
            className="sidebar-profile"
            onClick={() => go("Profile")}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === "Enter" && go("Profile")}
          >
            <div className="avatar">SD</div>
            <div>
              <strong>{profileName}</strong>
              <span>Community member</span>
            </div>
            <Icon name="chevron" size={15} />
          </div>
        </div>
      </aside>

      <div className="main-shell">
        <header className="topbar max-[760px]:!h-auto max-[760px]:!gap-2 max-[760px]:!pb-3 max-[760px]:!pl-[max(12px,env(safe-area-inset-left))] max-[760px]:!pr-[max(12px,env(safe-area-inset-right))] max-[760px]:!pt-[max(48px,env(safe-area-inset-top))]">
          <div className="desktop-breadcrumb">
            Your safety, connected <span>/</span>{" "}
            <strong>
              {tab === "Home"
                ? "Overview"
                : tab === "Admin"
                  ? "Admin workspace"
                  : tab}
            </strong>
          </div>
          <div className="mobile-brand">
            <Brand small />
          </div>
          <div className="topbar-right shrink-0 max-[760px]:!gap-1">
            <span className="system-status">
              <i /> Demo workspace ready
            </span>
            <div className="language-switch !gap-0 rounded-lg border border-slate-200 bg-slate-50 !text-sm !text-slate-600" role="group" aria-label="Display language">
              <Icon name="globe" size={15} />
              <button
                className={`min-h-11 min-w-11 rounded-lg ${language === "KH" ? "selected bg-blue-100" : ""}`}
                aria-label="Switch to Khmer"
                aria-pressed={language === "KH"}
                onClick={() => setLanguage("KH")}
              >
                KH
              </button>
              <button
                className={`min-h-11 min-w-11 rounded-lg ${language === "EN" ? "selected bg-blue-100" : ""}`}
                aria-label="Switch to English"
                aria-pressed={language === "EN"}
                onClick={() => setLanguage("EN")}
              >
                EN
              </button>
            </div>
            <button
              className="notification-button flex min-h-11 min-w-11 items-center justify-center"
              aria-label="Notifications"
              onClick={() => setModal("notifications")}
            >
              <Icon name="bell" size={21} />
              {["n1", "n2", "n3", "n4"].some(
                (id) =>
                  !notificationRead.includes(id) &&
                  !deletedNotifications.includes(id),
              ) && <i />}
            </button>
            <button
              className="avatar top-avatar max-[760px]:hidden"
              aria-label="Open profile"
              onClick={() => go("Profile")}
            >
              SD
            </button>
          </div>
        </header>

        <main>
          {(tab === "Home" || tab === "Explore") && (
            <>
              <section className="page-heading">
                <div>
                  <div className="eyebrow">
                    <span /> COMMUNITY-POWERED ROAD SAFETY
                  </div>
                  <h1>
                    {language === "KH"
                      ? "ការធ្វើដំណើរមានសុវត្ថិភាព ចាប់ផ្តើមនៅទីនេះ។"
                      : tab === "Explore"
                        ? "Know the road ahead."
                        : "A safer journey starts here."}
                  </h1>
                  <p>
                    {language === "KH"
                      ? "ធ្វើដំណើរប្រកបដោយសុវត្ថិភាព ជាមួយ KhmerWay"
                      : "Real-time awareness. Smarter routes. A community looking out for you."}
                  </p>
                </div>
                <button className="primary heading-report" onClick={openReport}>
                  <Icon name="plus" size={18} />
                  Report a hazard
                </button>
              </section>
              <div className="location-line">
                <span>
                  <Icon name="location" size={14} />
                  <strong>Phnom Penh, Cambodia</strong>
                  <span className="location-divider" />
                  Monday, 24 June
                </span>
                <span className="prototype-label">
                  <i />
                  Interactive prototype · Sample data
                </span>
              </div>
              <div className="dashboard-grid">
                <section className="map-panel">
                  <div className="map-toolbar">
                    <div className="map-tabs">
                      <button
                        className={tab === "Home" ? "selected" : ""}
                        onClick={() => setTab("Home")}
                      >
                        <Icon name="map" size={16} />
                        Safety map
                      </button>
                      <button
                        className={tab === "Explore" ? "selected" : ""}
                        onClick={() => setTab("Explore")}
                      >
                        <Icon name="people" size={16} />
                        Community reports
                      </button>
                    </div>
                    <span className="map-live">
                      <i />
                      {activeCount} active reports
                    </span>
                  </div>
                  <div className="map-container">
                    <SafetyMap
                      hazards={showHazards ? shownHazards : []}
                      onHazard={openHazard}
                      showRoutes={showRoutes}
                      selectedRoute={selectedRoute}
                      layer={layer}
                    />
                    <div className="map-search-area">
                      <div className="map-search">
                        <Icon name="search" size={20} />
                        <input
                          aria-label="Search destination"
                          placeholder={
                            language === "KH"
                              ? "តើអ្នកចង់ទៅទីណា?"
                              : "Where do you want to go?"
                          }
                          value={destination}
                          onFocus={() => setSearchOpen(true)}
                          onChange={(e) => {
                            setDestination(e.target.value)
                            setSearchOpen(true)
                          }}
                          onKeyDown={(e) => {
                            if (e.key === "Enter" && destination)
                              chooseDestination(destination)
                          }}
                        />
                        <button
                          aria-label="Voice search information"
                          onClick={() =>
                            notify(
                              "Voice search is not connected in this prototype. Please type a destination.",
                            )
                          }
                        >
                          <Icon name="mic" size={18} />
                        </button>
                        <button
                          className="search-directions"
                          aria-label="Find a safer route"
                          onClick={() => setModal("routes")}
                        >
                          <Icon name="route" size={21} />
                        </button>
                      </div>
                      {searchOpen && (
                        <div className="search-suggestions">
                          <div className="suggestion-heading">
                            RECENT & SUGGESTED PLACES
                            <button
                              aria-label="Close suggestions"
                              onClick={() => setSearchOpen(false)}
                            >
                              <Icon name="close" size={14} />
                            </button>
                          </div>
                          {destinations
                            .filter((d) =>
                              d.toLowerCase().includes(
                                destination.toLowerCase(),
                              ),
                            )
                            .map((d) => (
                              <button
                                key={d}
                                onClick={() => chooseDestination(d)}
                              >
                                <Icon name="location" size={17} />
                                <span>{d}</span>
                                <Icon name="arrow" size={14} />
                              </button>
                            ))}
                          {destination &&
                            !destinations.some((d) =>
                              d.toLowerCase().includes(
                                destination.toLowerCase(),
                              ),
                            ) && (
                              <button
                                onClick={() => chooseDestination(destination)}
                              >
                                <Icon name="search" size={17} />
                                Plan demo route to “{destination}”
                              </button>
                            )}
                        </div>
                      )}
                    </div>
                    <div className="map-floating-filters">
                      <button
                        className={showHazards ? "on" : ""}
                        onClick={() => setShowHazards(!showHazards)}
                      >
                        <span className="tiny-dot orange-dot" />
                        Hazards{" "}
                        <span className="filter-number">{activeCount}</span>
                      </button>
                      <button
                        className={showRoutes ? "on" : ""}
                        onClick={() => setShowRoutes(!showRoutes)}
                      >
                        <Icon name="route" size={14} />
                        Safer routes
                      </button>
                    </div>
                    <div className="layers-wrapper">
                      <button
                        className={`layers-button ${
                          layersOpen ? "selected" : ""
                        }`}
                        onClick={() => setLayersOpen(!layersOpen)}
                      >
                        <Icon name="layers" size={18} />
                        <span>Layers</span>
                      </button>
                      {layersOpen && (
                        <div className="layers-menu">
                          <strong>Map layers</strong>
                          {[
                            "Standard",
                            "Hazard",
                            "Flooding",
                            "Road condition",
                            "Street lighting",
                            "Traffic",
                          ].map((l) => (
                            <button
                              key={l}
                              className={layer === l ? "selected" : ""}
                              onClick={() => {
                                setLayer(l)
                                setLayersOpen(false)
                                if (l === "Flooding") setFilter("Flooding")
                                else if (l === "Street lighting")
                                  setFilter("Poor lighting")
                                else if (l === "Road condition")
                                  setFilter("Road damage")
                                else setFilter("All reports")
                                if (l === "Traffic")
                                  notify(
                                    "Illustrative traffic layer. No live traffic feed is connected.",
                                  )
                              }}
                            >
                              {l}
                              {layer === l && <Icon name="check" size={14} />}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                    <div className="map-recommendation">
                      <div className="recommendation-icon">
                        <Icon name="shield" size={21} />
                      </div>
                      <div>
                        <strong>
                          A little longer. A lot more peace of mind.
                        </strong>
                        <p>Find a route that puts your safety first.</p>
                      </div>
                      <button onClick={() => setModal("routes")}>
                        Find a safer route
                        <Icon name="arrow" size={16} />
                      </button>
                    </div>
                    {navigating && (
                      <div className="navigation-overlay">
                        <Icon name="route" size={28} />
                        <div>
                          <strong>Demo navigation active</strong>
                          <p>
                            {routes[selectedRoute].time} min ·{" "}
                            {routes[selectedRoute].distance} km to{" "}
                            {destination || "Royal Palace"}
                          </p>
                          <small>
                            Simulated only. Do not use for real travel.
                          </small>
                        </div>
                        <button
                          className="danger-button"
                          onClick={() => setNavigating(false)}
                        >
                          Exit
                        </button>
                      </div>
                    )}
                  </div>
                  <div className="map-legend">
                    <span>
                      <i className="legend-dot teal" />
                      Safer route
                    </span>
                    <span>
                      <i className="legend-dot blue" />
                      Flooding
                    </span>
                    <span>
                      <i className="legend-dot orange" />
                      Road damage
                    </span>
                    <span>
                      <i className="legend-dot navy" />
                      Poor lighting
                    </span>
                    <span>
                      <i className="legend-dot red" />
                      High risk
                    </span>
                    <button onClick={() => setModal("legend")}>
                      <Icon name="help" size={14} />
                    </button>
                  </div>
                </section>
                <aside className="safety-sidebar">
                  <section className="safety-status-card">
                    <div className="section-title">
                      <h2>Your area at a glance</h2>
                      <span className="small-icon">
                        <Icon name="shield" size={18} />
                      </span>
                    </div>
                    <div className="safety-overview">
                      <div className="safety-ring">
                        <Icon name="shield" size={29} />
                      </div>
                      <div>
                        <span className="safety-status-label">STAY AWARE</span>
                        <h3>A little caution goes a long way</h3>
                        <p>Some hazards reported nearby</p>
                      </div>
                    </div>
                    <div className="safety-stats">
                      <button onClick={() => setModal("alerts")}>
                        <strong className="orange-text">{activeCount}</strong>
                        <span>Nearby hazards</span>
                      </button>
                      <button onClick={() => setModal("routes")}>
                        <strong className="teal-text">12</strong>
                        <span>Safer roads</span>
                      </button>
                      <button onClick={() => setTab("Explore")}>
                        <strong>8</strong>
                        <span>Total reports</span>
                      </button>
                    </div>
                    <div className="last-updated">
                      <span>
                        <i />
                        Updated 2 minutes ago
                      </span>
                      <span>Demo data</span>
                    </div>
                  </section>
                  <section className="nearby-section">
                    <div className="section-title">
                      <h2>
                        Nearby alerts <span>{activeCount}</span>
                      </h2>
                      <button
                        className="text-button"
                        onClick={() => setModal("alerts")}
                      >
                        View all
                        <Icon name="arrow" size={13} />
                      </button>
                    </div>
                    {reportList(true)}
                  </section>
                  <button
                    className="safety-tip"
                    onClick={() => setModal("tips")}
                  >
                    <span className="tip-bulb">
                      <Icon name="spark" size={19} />
                    </span>
                    <div>
                      <strong>A safer journey starts with awareness</strong>
                      <p>Check road conditions before you head out.</p>
                    </div>
                    <Icon name="chevron" size={15} />
                  </button>
                </aside>
              </div>
              {tab === "Explore" && (
                <section className="explore-reports">
                  <div className="section-title">
                    <h2>Community road reports</h2>
                    <span className="prototype-label">
                      Illustrative reports
                    </span>
                  </div>
                  <div className="filter-row">
                    {[
                      "All reports",
                      ...categories.slice(0, 6).map((c) => c.name),
                    ].map((f) => (
                      <button
                        className={filter === f ? "active" : ""}
                        key={f}
                        onClick={() => setFilter(f)}
                      >
                        {f}
                      </button>
                    ))}
                  </div>
                  {reportList()}
                </section>
              )}
              <section className="community-strip">
                <div className="community-strip-title">
                  <div className="community-strip-icon">
                    <Icon name="people" size={24} />
                  </div>
                  <div>
                    <h3>Small actions. Safer journeys.</h3>
                    <p>Every confirmed report helps someone get home safely.</p>
                  </div>
                </div>
                <div className="community-strip-stat">
                  <strong>
                    2,480<span>+</span>
                  </strong>
                  <span>Community members</span>
                </div>
                <div className="community-strip-stat">
                  <strong>1,286</strong>
                  <span>Hazards resolved</span>
                </div>
                <button onClick={() => setModal("community")}>
                  Be part of the change
                  <Icon name="arrow" size={16} />
                </button>
              </section>
              <div className="bottom-note">
                <Icon name="shield" size={14} />
                <span>
                  Community information is a guide, not a guarantee. Stay alert
                  and travel responsibly.
                </span>
                <span className="demo-note">All figures are illustrative.</span>
              </div>
            </>
          )}

          {tab === "Saved" && (
            <>
              <PageHeading
                eyebrow="YOUR EVERYDAY JOURNEYS"
                title="Good places. Better ways there."
                text="Your favorite places and safer routes, all in one place."
              />
              <div className="saved-grid">
                {saved.length ? (
                  saved.map((s, i) => (
                    <article className="saved-card" key={s}>
                      <div
                        className={`saved-illustration illustration-${i % 3}`}
                      >
                        <Icon
                          name={
                            s === "Home"
                              ? "home"
                              : s === "Work"
                                ? "chart"
                                : "route"
                          }
                          size={38}
                        />
                        <span className="saved-tag">
                          <Icon name="bookmark" size={12} />
                          Saved place
                        </span>
                      </div>
                      <div className="saved-card-content">
                        <h3>{s}</h3>
                        <p>
                          {s === "Home"
                            ? "Toul Kork, Phnom Penh"
                            : s === "Work"
                              ? "BKK1, Phnom Penh"
                              : "Phnom Penh, Cambodia"}
                        </p>
                        <div>
                          <button
                            className="text-button"
                            onClick={() => chooseDestination(s)}
                          >
                            Find a safer route
                            <Icon name="arrow" size={16} />
                          </button>
                          <button
                            className="icon-button"
                            aria-label={`Unsave ${s}`}
                            onClick={() => {
                              setSaved(saved.filter((x) => x !== s))
                              notify("Removed from saved places.")
                            }}
                          >
                            <Icon name="bookmark" size={18} />
                          </button>
                        </div>
                      </div>
                    </article>
                  ))
                ) : (
                  <div className="empty-state">
                    <Icon name="bookmark" size={40} />
                    <h3>Your next journey starts here</h3>
                    <p>Save a place or a route to find it here.</p>
                  </div>
                )}
                <button
                  className="add-place-card"
                  onClick={() => setModal("add-place")}
                >
                  <Icon name="plus" size={30} />
                  <strong>Add a favorite place</strong>
                  <span>Keep your everyday destinations close</span>
                </button>
              </div>
              <div className="info-banner">
                <Icon name="shield" />
                <p>
                  Road conditions change. We’ll show updated demo hazard
                  information when you plan a new route.
                </p>
              </div>
            </>
          )}

          {tab === "Profile" && (
            <>
              <PageHeading
                eyebrow="YOUR COMMUNITY IMPACT"
                title={`Hello, ${profileName.split(" ")[0]}.`}
                text="Every thoughtful contribution makes our roads a little safer."
              />
              <div className="profile-layout">
                <section className="profile-card">
                  <div className="large-avatar">SD</div>
                  <h2>{profileName}</h2>
                  <p>@{profileName.toLowerCase().replace(" ", ".")}</p>
                  <span className="profile-badge">
                    <Icon name="shield" size={14} />
                    Community contributor
                  </span>
                  <div className="profile-info">
                    <span>
                      <Icon name="location" size={16} />
                      {profileLocation}
                    </span>
                    <span>
                      <Icon name="clock" size={16} />
                      Member since March 2024
                    </span>
                  </div>
                  <button
                    className="secondary full"
                    onClick={() => setModal("edit-profile")}
                  >
                    Edit profile
                  </button>
                </section>
                <div>
                  <div className="profile-stats">
                    {[
                      ["12", "Reports submitted"],
                      ["9", "Confirmed reports"],
                      ["4", "Hazards resolved"],
                      ["340", "Community points"],
                    ].map(([n, label]) => (
                      <div key={label}>
                        <Icon
                          name={label.includes("points") ? "spark" : "shield"}
                          size={22}
                        />
                        <strong>{n}</strong>
                        <span>{label}</span>
                      </div>
                    ))}
                  </div>
                  <section className="content-card">
                    <div className="section-title">
                      <h2>Recognition that means something</h2>
                      <Icon name="heart" />
                    </div>
                    <p className="muted">
                      Earned for useful, accurate contributions — not the number
                      of reports.
                    </p>
                    <div className="achievement-grid">
                      {[
                        ["shield", "First Reporter"],
                        ["heart", "Road Safety Hero"],
                        ["people", "Community Protector"],
                        ["check", "Trusted Contributor"],
                      ].map(([icon, label], i) => (
                        <button
                          key={label}
                          onClick={() =>
                            notify(
                              i < 2
                                ? `${label}: earned for verified, helpful contributions.`
                                : `${label}: keep making accurate contributions to unlock this achievement.`,
                            )
                          }
                          className={i > 1 ? "locked" : ""}
                        >
                          <span>
                            <Icon name={icon as IconName} size={28} />
                          </span>
                          <strong>{label}</strong>
                          <small>{i < 2 ? "Earned" : "In progress"}</small>
                        </button>
                      ))}
                    </div>
                  </section>
                  <section className="content-card">
                    <h2>Account & preferences</h2>
                    <div className="settings-list">
                      {[
                        ["My reports", "map", "my-reports"],
                        ["Notification preferences", "bell", "preferences"],
                        ["Privacy & data", "shield", "privacy"],
                        ["Language preferences", "globe", "language"],
                        ["Help & support", "help", "help"],
                      ].map(([label, icon, view]) => (
                        <button key={label} onClick={() => setModal(view)}>
                          <Icon name={icon as IconName} />
                          <span>{label}</span>
                          <Icon name="chevron" size={16} />
                        </button>
                      ))}
                      <button onClick={() => setModal("auth")}>
                        <Icon name="logout" />
                        <span>Try login / registration</span>
                        <Icon name="chevron" size={16} />
                      </button>
                      <button onClick={() => go("Admin")}>
                        <Icon name="chart" />
                        <span>Admin workspace (demo)</span>
                        <Icon name="chevron" size={16} />
                      </button>
                    </div>
                  </section>
                </div>
              </div>
            </>
          )}

          {tab === "Admin" && (
            <>
              <PageHeading
                eyebrow="ADMIN WORKSPACE · DEMO ACCESS"
                title="Better visibility. Safer communities."
                text="Review community reports and monitor Cambodia’s road safety landscape."
              />
              <div className="admin-kpis">
                {[
                  ["2,480", "Registered users"],
                  [String(hazards.length), "Hazard reports"],
                  [
                    String(
                      hazards.filter((h) => h.status === "Confirmed").length,
                    ),
                    "Confirmed reports",
                  ],
                  [
                    String(
                      hazards.filter((h) => h.status === "Resolved").length,
                    ),
                    "Resolved hazards",
                  ],
                  [
                    String(
                      hazards.filter(
                        (h) => h.severity === "High" && h.status !== "Resolved",
                      ).length,
                    ),
                    "High-risk locations",
                  ],
                ].map(([value, label]) => (
                  <div className="content-card" key={label}>
                    <Icon name="chart" />
                    <span>{label}</span>
                    <strong>{value}</strong>
                    <small>Illustrative prototype data</small>
                  </div>
                ))}
              </div>
              <div className="admin-charts">
                <section className="content-card">
                  <h2>Reports by category</h2>
                  <div className="bar-chart">
                    {categories.slice(0, 6).map((c, i) => (
                      <div key={c.name}>
                        <span>{c.name}</span>
                        <div>
                          <i
                            className={c.color}
                            style={{ width: `${[82, 65, 40, 28, 22, 48][i]}%` }}
                          />
                        </div>
                        <b>{[42, 34, 21, 14, 11, 25][i]}</b>
                      </div>
                    ))}
                  </div>
                  <small className="muted">
                    Illustrative distribution, not live totals
                  </small>
                </section>
                <section className="content-card">
                  <h2>Weekly reporting activity</h2>
                  <div className="weekly-chart">
                    {[38, 65, 44, 80, 55, 92, 67].map((v, i) => (
                      <div key={i}>
                        <div style={{ height: `${v}%` }} />
                        <span>{["M", "T", "W", "T", "F", "S", "S"][i]}</span>
                      </div>
                    ))}
                  </div>
                  <small className="muted">
                    Sample trend · Community contributions
                  </small>
                </section>
                <section className="content-card province-card">
                  <h2>Geographic overview</h2>
                  <SafetyMap
                    hazards={hazards}
                    onHazard={openHazard}
                    showRoutes={false}
                  />
                  <small className="muted">Phnom Penh sample hotspots</small>
                </section>
              </div>
              <section className="content-card admin-table">
                <div className="section-title">
                  <h2>Hazard management</h2>
                  <select
                    value={adminFilter}
                    onChange={(e) => setAdminFilter(e.target.value)}
                  >
                    {[
                      "All",
                      "Pending",
                      "Confirmed",
                      "Resolved",
                      "Rejected",
                    ].map((f) => (
                      <option key={f}>{f}</option>
                    ))}
                  </select>
                </div>
                <div className="table-scroll">
                  <table>
                    <thead>
                      <tr>
                        {[
                          "Report ID",
                          "Hazard / location",
                          "Reporter",
                          "Severity",
                          "Submitted",
                          "Status",
                          "Actions",
                        ].map((h) => (
                          <th key={h}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {hazards
                        .filter(
                          (h) =>
                            adminFilter === "All" || h.status === adminFilter,
                        )
                        .map((h) => (
                          <tr key={h.id}>
                            <td>{h.id}</td>
                            <td>
                              <strong>{h.title}</strong>
                              <small>{h.location}</small>
                            </td>
                            <td>Community member</td>
                            <td>
                              <span
                                className={`severity ${h.severity.toLowerCase()}`}
                              >
                                {h.severity}
                              </span>
                            </td>
                            <td>{h.time}</td>
                            <td>
                              <span
                                className={`verification ${h.status.toLowerCase()}`}
                              >
                                {h.status}
                              </span>
                            </td>
                            <td>
                              <button
                                className="text-button"
                                onClick={() => {
                                  setActiveHazard(h)
                                  setModal("review")
                                }}
                              >
                                Review
                                <Icon name="chevron" size={14} />
                              </button>
                            </td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                </div>
              </section>
              <div className="info-banner">
                <Icon name="shield" />
                <p>
                  Demo administration only. Actions modify sample data in this
                  session; no real reports or user accounts are affected.
                </p>
              </div>
            </>
          )}
        </main>
        <footer>
          <Brand small />
          <span>Your Journey, A Safer Way.</span>
          <div>
            <button onClick={() => setModal("about")}>About</button>
            <button onClick={() => setModal("guidelines")}>
              Community guidelines
            </button>
            <button onClick={() => setModal("privacy")}>Privacy</button>
            <button onClick={() => setModal("help")}>Help center</button>
          </div>
          <small>© 2024 KhmerWay · Interactive concept</small>
        </footer>
      </div>

      <nav className="mobile-navigation">
        {[
          { label: "Home", icon: "home" },
          { label: "Explore", icon: "map" },
          { label: "Report", icon: "plus" },
          { label: "Saved", icon: "bookmark" },
          { label: "Profile", icon: "user" },
        ].map((n) => (
          <button
            className={`${tab === n.label ? "active" : ""} ${
              n.label === "Report" ? "mobile-report" : ""
            }`}
            key={n.label}
            onClick={() => go(n.label)}
          >
            <span>
              <Icon name={n.icon as IconName} size={21} />
            </span>
            {language === "KH"
              ? ({
                  Home: "ទំព័រដើម",
                  Explore: "រុករក",
                  Report: "រាយការណ៍",
                  Saved: "បានរក្សាទុក",
                  Profile: "ប្រវត្តិរូប",
                } as Record<string, string>)[n.label]
              : n.label}
          </button>
        ))}
      </nav>
      <button
        className={`assistant-launch ${assistant ? "opened" : ""}`}
        onClick={() => setAssistant(!assistant)}
        aria-label="Open KhmerWay Assistant"
      >
        {assistant ? (
          <Icon name="close" size={23} />
        ) : (
          <>
            <Icon name="spark" size={23} />
            <span>Ask KhmerWay</span>
            <i />
          </>
        )}
      </button>
      {assistant && (
        <section className="assistant-panel">
          <div className="assistant-header">
            <span>
              <Icon name="spark" size={23} />
            </span>
            <div>
              <strong>KhmerWay Assistant</strong>
              <small>Safety guidance, thoughtfully</small>
            </div>
            <button
              aria-label="Close assistant"
              onClick={() => setAssistant(false)}
            >
              <Icon name="close" size={20} />
            </button>
          </div>
          <div className="assistant-disclaimer">
            SIMULATED ASSISTANT · NOT LIVE AI
          </div>
          <div className="chat-messages">
            {messages.map((m, i) => (
              <div key={i} className={`chat-message ${m.role}`}>
                {m.text}
              </div>
            ))}
          </div>
          <div className="chat-quick">
            {["Is Toul Kork safe?", "Help me report a hazard"].map((q) => (
              <button key={q} onClick={() => sendMessage(q)}>
                {q}
              </button>
            ))}
          </div>
          <form
            className="chat-input"
            onSubmit={(e) => {
              e.preventDefault()
              sendMessage(chatText)
            }}
          >
            <input
              value={chatText}
              onChange={(e) => setChatText(e.target.value)}
              aria-label="Ask a road safety question"
              placeholder="Ask about your journey…"
            />
            <button aria-label="Send message">
              <Icon name="send" size={19} />
            </button>
          </form>
          <small className="chat-warning">
            Never use the app while driving.
          </small>
        </section>
      )}

      {modal && (
        <div
          className="modal-backdrop"
          onClick={(e) => {
            if (e.target === e.currentTarget) setModal(null)
          }}
        >
          <section
            ref={modalRef}
            className={`modal ${
              ["routes", "alerts", "report", "hazard", "review"].includes(modal)
                ? "wide-modal"
                : ""
            }`}
            role="dialog"
            aria-modal="true"
            aria-label={modal}
          >
            <button
              className="modal-close"
              aria-label="Close dialog"
              onClick={() => setModal(null)}
            >
              <Icon name="close" size={21} />
            </button>
            {modal === "routes" && (
              <>
                <div className="modal-eyebrow">
                  <Icon name="shield" size={15} />
                  SAFETY BEFORE SPEED
                </div>
                <h2>Find your safer route.</h2>
                <p className="modal-subtitle">
                  A smarter way to get where you’re going.
                </p>
                <div className="route-inputs">
                  <label>
                    <span className="origin-dot" />
                    <input
                      aria-label="Starting location"
                      value={start}
                      onChange={(e) => setStart(e.target.value)}
                      placeholder="Starting location"
                    />
                  </label>
                  <label>
                    <Icon name="location" size={17} />
                    <input
                      aria-label="Route destination"
                      value={destination}
                      placeholder="Choose a destination"
                      list="destinations"
                      onChange={(e) => setDestination(e.target.value)}
                    />
                    <datalist id="destinations">
                      {destinations.map((d) => (
                        <option value={d} key={d} />
                      ))}
                    </datalist>
                  </label>
                </div>
                <div className="travel-methods">
                  {[
                    ["Motorcycle", "bike"],
                    ["Car", "car"],
                    ["Bicycle", "bike"],
                    ["Walking", "walk"],
                  ].map(([label, icon]) => (
                    <button
                      key={label}
                      className={travel === label ? "active" : ""}
                      onClick={() => setTravel(label)}
                    >
                      <Icon name={icon as IconName} size={18} />
                      {label}
                    </button>
                  ))}
                </div>
                <div className="route-options">
                  {routes.map((r, i) => (
                    <button
                      key={r.name}
                      className={`route-option ${r.color} ${
                        selectedRoute === i ? "selected" : ""
                      }`}
                      onClick={() => setSelectedRoute(i)}
                    >
                      <div className="route-option-title">
                        <span className="radio-circle">
                          {selectedRoute === i && <i />}
                        </span>
                        <strong>{r.name}</strong>
                        {i === 0 && (
                          <span className="recommended">Recommended</span>
                        )}
                        <span className="route-time">
                          {r.time}
                          <small> min</small>
                        </span>
                      </div>
                      <p>
                        {r.via} · {r.distance} km · {r.hazards} reported hazards
                      </p>
                      <div className="route-score">
                        <Icon name="shield" size={15} />
                        <strong>{r.score}/100</strong> safety score
                        <span>{r.description}</span>
                      </div>
                    </button>
                  ))}
                </div>
                <div className="ai-recommendation">
                  <Icon name="spark" size={21} />
                  <div>
                    <strong>Why take the safer way?</strong>
                    <p>
                      Route A avoids sample reports of flooding, poor lighting,
                      and road damage. A few extra minutes can make a meaningful
                      difference.
                    </p>
                    <small>
                      Simulated recommendation · No route is guaranteed safe
                    </small>
                  </div>
                </div>
                <div className="modal-actions">
                  <button
                    className="secondary"
                    onClick={() => {
                      const value = `${routes[selectedRoute].name} to ${destination || "Royal Palace"}`
                      setSaved((old) =>
                        old.includes(value)
                          ? old.filter((x) => x !== value)
                          : [...old, value],
                      )
                      notify(
                        saved.includes(value)
                          ? "Route removed from saved."
                          : "Route saved to your places.",
                      )
                    }}
                  >
                    <Icon name="bookmark" size={17} />
                    Save route
                  </button>
                  <button
                    className="primary"
                    onClick={() => {
                      if (!destination || !start) {
                        notify("Please enter a starting point and destination.")
                        return
                      }
                      setNavigating(true)
                      setTab("Home")
                      setModal(null)
                      notify(
                        "Demo navigation started. This is not real turn-by-turn guidance.",
                      )
                    }}
                  >
                    <Icon name="location" size={17} />
                    Start demo navigation
                  </button>
                </div>
                <button
                  className="text-button route-detail-link"
                  onClick={() => setModal("route-details")}
                >
                  View selected route details
                  <Icon name="arrow" size={15} />
                </button>
              </>
            )}
            {modal === "route-details" && (
              <>
                <div className="modal-eyebrow">ILLUSTRATIVE ROUTE PREVIEW</div>
                <h2>{routes[selectedRoute].name}</h2>
                <div className="detail-map">
                  <SafetyMap
                    hazards={hazards}
                    onHazard={openHazard}
                    selectedRoute={selectedRoute}
                  />
                </div>
                <div className="detail-stats">
                  <div>
                    <strong>{routes[selectedRoute].time} min</strong>
                    <span>Travel time</span>
                  </div>
                  <div>
                    <strong>{routes[selectedRoute].distance} km</strong>
                    <span>Distance</span>
                  </div>
                  <div>
                    <strong>{routes[selectedRoute].score}/100</strong>
                    <span>Safety score</span>
                  </div>
                </div>
                <p className="muted">
                  {start} → {destination || "Royal Palace"}.{" "}
                  {routes[selectedRoute].description}.{" "}
                  {routes[selectedRoute].hazards} sample hazards along this
                  route.
                </p>
                <div className="warning-banner">
                  <Icon name="warning" size={20} />
                  Road conditions may change. A higher score is not a guarantee
                  of safety.
                </div>
                <button
                  className="primary full"
                  onClick={() => setModal("routes")}
                >
                  Compare route options
                </button>
              </>
            )}

            {modal === "report" && (
              <>
                {step < 6 ? (
                  <>
                    <div className="modal-eyebrow">
                      A SMALL ACTION. A SAFER COMMUNITY.
                    </div>
                    <h2>Report a road hazard</h2>
                    <p className="modal-subtitle">
                      Only report when you’re safely stopped.
                    </p>
                    <div className="report-stepper">
                      {[
                        "Category",
                        "Location",
                        "Evidence",
                        "Details",
                        "Review",
                      ].map((label, i) => (
                        <div
                          className={step >= i + 1 ? "active" : ""}
                          key={label}
                        >
                          <span>
                            {step > i + 1 ? (
                              <Icon name="check" size={14} />
                            ) : (
                              i + 1
                            )}
                          </span>
                          <small>{label}</small>
                        </div>
                      ))}
                    </div>
                    {step === 1 && (
                      <>
                        <h3 className="step-title">
                          What’s happening on the road?
                        </h3>
                        <div className="category-grid">
                          {categories.map((c, i) => (
                            <button
                              key={c.name}
                              className={reportCategory === i ? "selected" : ""}
                              onClick={() => setReportCategory(i)}
                            >
                              <span className={`category-icon ${c.color}`}>
                                <Icon name={c.icon} size={25} />
                              </span>
                              <strong>{c.name}</strong>
                              {reportCategory === i && (
                                <span className="category-check">
                                  <Icon name="check" size={13} />
                                </span>
                              )}
                            </button>
                          ))}
                        </div>
                      </>
                    )}
                    {step === 2 && (
                      <>
                        <h3 className="step-title">Where is the hazard?</h3>
                        <label className="field-label">
                          Location
                          <input
                            value={reportLocation}
                            onChange={(e) => setReportLocation(e.target.value)}
                            placeholder="Search or enter a road name"
                          />
                        </label>
                        <div className="report-map">
                          <SafetyMap
                            hazards={[]}
                            onHazard={() => {}}
                            showRoutes={false}
                            onPick={(x, y) => {
                              setPickedPoint({ x, y })
                              notify(
                                "Pin moved. Confirm the road name before continuing.",
                              )
                            }}
                          />
                          <div
                            className="dropped-pin"
                            style={{
                              left: `${pickedPoint.x}%`,
                              top: `${pickedPoint.y}%`,
                            }}
                          >
                            <Icon name="location" size={25} />
                          </div>
                        </div>
                        <p className="field-hint">
                          <Icon name="location" size={14} />
                          Click the map to place a pin. GPS is simulated in this
                          prototype.
                        </p>
                      </>
                    )}
                    {step === 3 && (
                      <>
                        <h3 className="step-title">
                          A little evidence helps everyone.
                        </h3>
                        <p className="muted">
                          Optional. Never put yourself at risk to capture a
                          hazard.
                        </p>
                        <input
                          className="hidden-input"
                          type="file"
                          accept="image/*,video/*"
                          multiple
                          ref={fileInput}
                          onChange={(e) => {
                            const files = Array.from(e.target.files || [])
                            const valid = files.filter(
                              (f) => f.size <= 20 * 1024 * 1024,
                            )
                            if (valid.length !== files.length)
                              notify("Some files exceed the 20 MB demo limit.")
                            setPhotos((old) => [
                              ...old,
                              ...valid.map((f) => ({
                                url: URL.createObjectURL(f),
                                type: f.type,
                              })),
                            ])
                          }}
                        />
                        <button
                          className="upload-area"
                          onClick={() => fileInput.current?.click()}
                        >
                          <span>
                            <Icon name="upload" size={29} />
                          </span>
                          <strong>Upload photos or a short video</strong>
                          <p>Choose from your device · Up to 20 MB each</p>
                          <small>
                            Photos stay in this browser session only.
                          </small>
                        </button>
                        <div className="photo-previews">
                          {photos.map((p, i) => (
                            <div key={p.url}>
                              {p.type.startsWith("video/") ? (
                                <video
                                  src={p.url}
                                  controls
                                  aria-label={`Video evidence ${i + 1}`}
                                />
                              ) : (
                                <img src={p.url} alt={`Evidence ${i + 1}`} />
                              )}
                              <span>Evidence {i + 1}</span>
                              <button
                                aria-label={`Remove evidence ${i + 1}`}
                                onClick={() => {
                                  URL.revokeObjectURL(p.url)
                                  setPhotos(
                                    photos.filter((x) => x.url !== p.url),
                                  )
                                }}
                              >
                                <Icon name="close" size={13} />
                              </button>
                            </div>
                          ))}
                        </div>
                      </>
                    )}
                    {step === 4 && (
                      <>
                        <h3 className="step-title">
                          Help others understand the situation.
                        </h3>
                        <label className="field-label">
                          Hazard description *
                          <textarea
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            placeholder="What should other travelers know?"
                            rows={3}
                          />
                        </label>
                        <label className="field-label">Severity level</label>
                        <div className="severity-picker">
                          {["Low", "Medium", "High"].map((s) => (
                            <button
                              key={s}
                              className={`${s.toLowerCase()} ${
                                severity === s ? "selected" : ""
                              }`}
                              onClick={() => setSeverity(s)}
                            >
                              {s}
                              {severity === s && (
                                <Icon name="check" size={15} />
                              )}
                            </button>
                          ))}
                        </div>
                        <label className="field-label">
                          Is the road still accessible?
                          <select
                            value={accessible}
                            onChange={(e) => setAccessible(e.target.value)}
                          >
                            <option>Yes, with caution</option>
                            <option>No, road is blocked</option>
                            <option>Not sure</option>
                          </select>
                        </label>
                        <label className="field-label">
                          Date and time
                          <input
                            type="datetime-local"
                            value={reportDate}
                            onChange={(e) => setReportDate(e.target.value)}
                          />
                        </label>
                        <label className="field-label">
                          Additional notes (optional)
                          <input
                            placeholder="Any useful nearby landmarks or details"
                            value={reportNotes}
                            onChange={(e) => setReportNotes(e.target.value)}
                          />
                        </label>
                      </>
                    )}
                    {step === 5 && (
                      <>
                        <h3 className="step-title">
                          One last look before you share.
                        </h3>
                        <div className="report-review">
                          <span
                            className={`category-icon ${categories[reportCategory ?? 0].color}`}
                          >
                            <Icon
                              name={categories[reportCategory ?? 0].icon}
                              size={29}
                            />
                          </span>
                          <h3>{categories[reportCategory ?? 0].name}</h3>
                          <p>{reportLocation}</p>
                          <div>
                            <span>Severity</span>
                            <strong>{severity}</strong>
                          </div>
                          <div>
                            <span>Road accessibility</span>
                            <strong>{accessible}</strong>
                          </div>
                          <div>
                            <span>Evidence attached</span>
                            <strong>{photos.length} file(s)</strong>
                          </div>
                          <p className="review-description">{description}</p>
                        </div>
                        <div className="info-banner">
                          <Icon name="clock" size={20} />
                          <p>
                            Your report will be marked{" "}
                            <strong>Pending verification</strong>. Community
                            reports are not automatically verified.
                          </p>
                        </div>
                      </>
                    )}
                    <div className="modal-actions report-actions">
                      <button
                        className="secondary"
                        onClick={() =>
                          step === 1 ? setModal(null) : setStep(step - 1)
                        }
                      >
                        {step === 1 ? "Cancel" : "Back"}
                      </button>
                      <span>Step {step} of 5</span>
                      <button
                        className="primary"
                        onClick={() => {
                          if (step === 1 && reportCategory === null) {
                            notify("Choose a hazard category to continue.")
                            return
                          }
                          if (step === 2 && !reportLocation.trim()) {
                            notify("Enter a location for your report.")
                            return
                          }
                          if (step === 4 && !description.trim()) {
                            notify("Please describe the hazard.")
                            return
                          }
                          step === 5 ? submitReport() : setStep(step + 1)
                        }}
                      >
                        {step === 5
                          ? "Submit hazard report"
                          : step === 2
                            ? "Confirm location"
                            : "Continue"}
                        <Icon name={step === 5 ? "send" : "arrow"} size={16} />
                      </button>
                    </div>
                  </>
                ) : (
                  <div className="success-state">
                    <div className="success-animation">
                      <Icon name="check" size={42} />
                    </div>
                    <div className="modal-eyebrow">
                      THAT’S THE COMMUNITY SPIRIT.
                    </div>
                    <h2>
                      One report.
                      <br />A safer way for everyone.
                    </h2>
                    <p>Thank you for helping keep Cambodia’s roads safer!</p>
                    <div className="success-report">
                      <strong>{reportId}</strong>
                      <span>
                        {categories[reportCategory ?? 0].name} ·{" "}
                        {reportLocation}
                      </span>
                      <span className="verification pending">
                        <Icon name="clock" size={13} />
                        Pending verification
                      </span>
                    </div>
                    <small>
                      This demo report is stored only for the current session.
                    </small>
                    <button
                      className="primary full"
                      onClick={() => {
                        setModal(null)
                        setTab("Explore")
                        setFilter("All reports")
                      }}
                    >
                      View on community map
                      <Icon name="arrow" size={17} />
                    </button>
                  </div>
                )}
              </>
            )}

            {(modal === "hazard" || modal === "review") && activeHazard && (
              <>
                <div className="modal-eyebrow">
                  COMMUNITY ROAD REPORT · {activeHazard.id}
                </div>
                <div className="hazard-detail-heading">
                  <span
                    className={`category-icon ${categories[activeHazard.category].color}`}
                  >
                    <Icon
                      name={categories[activeHazard.category].icon}
                      size={26}
                    />
                  </span>
                  <div>
                    <h2>{activeHazard.title}</h2>
                    <p>{activeHazard.location}</p>
                  </div>
                </div>
                <div className="detail-badges">
                  <span
                    className={`severity ${activeHazard.severity.toLowerCase()}`}
                  >
                    {activeHazard.severity} severity
                  </span>
                  <span
                    className={`verification ${activeHazard.status.toLowerCase()}`}
                  >
                    <Icon
                      name={
                        activeHazard.status === "Confirmed" ? "shield" : "clock"
                      }
                      size={13}
                    />
                    {activeHazard.status}
                  </span>
                  <span className="muted">
                    <Icon name="clock" size={13} />
                    {activeHazard.time}
                  </span>
                </div>
                <div className="detail-map">
                  <SafetyMap
                    hazards={[activeHazard]}
                    onHazard={() => {}}
                    showRoutes={false}
                  />
                </div>
                <p className="detail-description">
                  {activeHazard.description ||
                    (activeHazard.category === 0
                      ? "Community members report water across this section of Street 163. Water depth is uncertain. Consider an alternative route and never drive into floodwater."
                      : "A community report identifies a road condition that may require extra care. Check the location and consider a safer alternative route.")}
                </p>
                {activeHazard.own && (
                  <div className="report-observation">
                    <span>
                      <Icon name="clock" size={13} />
                      Observed: {activeHazard.observedAt?.replace("T", " at ")}
                    </span>
                    <span>Accessibility: {activeHazard.accessible}</span>
                    {activeHazard.notes && <p>{activeHazard.notes}</p>}
                  </div>
                )}
                {activeHazard.evidence?.map((file, i) => (
                  <div className="evidence-image" key={file.url}>
                    {file.type.startsWith("video/") ? (
                      <video
                        src={file.url}
                        controls
                        aria-label={`Report video ${i + 1}`}
                      />
                    ) : (
                      <img
                        src={file.url}
                        alt={`Community-submitted evidence ${i + 1}`}
                      />
                    )}
                    <span>Community evidence · Unverified · Session only</span>
                  </div>
                ))}
                {activeHazard.category === 0 && !activeHazard.own && (
                  <div className="evidence-image">
                    <img
                      src={floodPhoto}
                      alt="Illustrative flooded street; not a photograph of this reported location"
                    />
                    <span>
                      Illustrative photo · Wes Warren / Unsplash · Not location
                      evidence
                    </span>
                  </div>
                )}
                <div className="community-confidence">
                  <Icon name="people" size={20} />
                  <div>
                    <strong>
                      {activeHazard.confirmations} community confirmations
                    </strong>
                    <p>
                      {activeHazard.status === "Pending"
                        ? "Unverified community report. Use your own judgment."
                        : activeHazard.status === "Resolved"
                          ? "Marked resolved in this prototype session."
                          : "Community-confirmed, not independently verified."}
                    </p>
                  </div>
                </div>
                {modal === "review" ? (
                  <div className="admin-actions">
                    <button
                      className="primary"
                      onClick={() => updateHazard("Confirmed")}
                    >
                      <Icon name="check" size={17} />
                      Verify report
                    </button>
                    <button
                      className="secondary"
                      onClick={() => updateHazard("Resolved")}
                    >
                      Mark resolved
                    </button>
                    <button
                      className="secondary"
                      onClick={() => {
                        updateHazard("Rejected")
                        setModal(null)
                      }}
                    >
                      Reject
                    </button>
                    <button
                      className="text-button"
                      onClick={() =>
                        notify("Additional information requested in this demo.")
                      }
                    >
                      Request more information
                    </button>
                  </div>
                ) : (
                  <div className="hazard-actions">
                    <button
                      className="primary"
                      disabled={activeHazard.status === "Resolved"}
                      onClick={() => {
                        if (confirmedReports.includes(activeHazard.id)) {
                          notify("You have already confirmed this report.")
                          return
                        }
                        updateHazard("Confirmed")
                        setConfirmedReports((old) => [...old, activeHazard.id])
                      }}
                    >
                      <Icon name="check" size={16} />I can confirm this
                    </button>
                    <button
                      className="secondary"
                      disabled={activeHazard.status === "Resolved"}
                      onClick={() => setModal("resolve-confirm")}
                    >
                      Hazard has been fixed
                    </button>
                    <button
                      className="icon-button"
                      aria-label="Share report"
                      onClick={() => {
                        if (navigator.clipboard)
                          navigator.clipboard
                            .writeText(
                              `${activeHazard.title} — ${activeHazard.location}. KhmerWay demo report ${activeHazard.id}`,
                            )
                            .then(() => notify("Demo report summary copied."))
                            .catch(() =>
                              notify(
                                `${activeHazard.id} · ${activeHazard.location}`,
                              ),
                            )
                        else
                          notify(
                            `${activeHazard.id} · ${activeHazard.location}`,
                          )
                      }}
                    >
                      <Icon name="share" size={19} />
                    </button>
                  </div>
                )}
                <div className="report-comments">
                  <h3>Community updates</h3>
                  <div className="sample-comment">
                    <span className="avatar">ML</span>
                    <div>
                      <strong>Malis L.</strong>
                      <p>Please slow down near the intersection.</p>
                      <small>Sample comment · 8 min ago</small>
                    </div>
                  </div>
                  {comments.map((c, i) => (
                    <div className="sample-comment" key={i}>
                      <span className="avatar">SD</span>
                      <div>
                        <strong>{profileName}</strong>
                        <p>{c}</p>
                        <small>Just now · Demo comment</small>
                      </div>
                    </div>
                  ))}
                  <form
                    className="comment-form"
                    onSubmit={(e) => {
                      e.preventDefault()
                      if (comment.trim()) {
                        setComments((old) => [...old, comment])
                        setComment("")
                      }
                    }}
                  >
                    <input
                      placeholder="Add useful information…"
                      aria-label="Community comment"
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                    />
                    <button aria-label="Post comment">
                      <Icon name="send" size={18} />
                    </button>
                  </form>
                </div>
                <div className="warning-banner">
                  <Icon name="warning" size={18} />
                  Road conditions may change. Always remain alert and use your
                  own judgment.
                </div>
              </>
            )}
            {modal === "resolve-confirm" && (
              <>
                <div className="modal-eyebrow">COMMUNITY UPDATE</div>
                <h2>Has this hazard been fixed?</h2>
                <p className="modal-subtitle">
                  Only confirm if you have observed the road yourself. This
                  action updates the sample report in this session.
                </p>
                <div className="modal-actions">
                  <button
                    className="secondary"
                    onClick={() => setModal("hazard")}
                  >
                    Go back
                  </button>
                  <button
                    className="primary"
                    onClick={() => {
                      updateHazard("Resolved")
                      setModal("hazard")
                    }}
                  >
                    Yes, mark resolved
                  </button>
                </div>
              </>
            )}
            {(modal === "alerts" || modal === "my-reports") && (
              <>
                <div className="modal-eyebrow">KNOW BEFORE YOU GO</div>
                <h2>
                  {modal === "my-reports"
                    ? "Your reporting history"
                    : "Road conditions around you"}
                </h2>
                <p className="modal-subtitle">
                  Stay informed before you travel. Sample community reports.
                </p>
                <div className="filter-row">
                  {[
                    "All reports",
                    ...categories.slice(0, 6).map((c) => c.name),
                  ].map((f) => (
                    <button
                      key={f}
                      className={filter === f ? "active" : ""}
                      onClick={() => setFilter(f)}
                    >
                      {f}
                    </button>
                  ))}
                </div>
                {reportList()}
              </>
            )}
            {modal === "notifications" && (
              <>
                <div className="modal-eyebrow">YOUR ROAD SAFETY UPDATES</div>
                <h2>A little heads-up.</h2>
                <p className="modal-subtitle">
                  Important updates for your next journey.
                </p>
                <div className="notification-controls">
                  <button
                    className="text-button"
                    onClick={() => {
                      setNotificationRead(["n1", "n2", "n3", "n4"])
                      notify("All notifications marked as read.")
                    }}
                  >
                    Mark all as read
                  </button>
                  <button
                    className="icon-button"
                    aria-label="Notification preferences"
                    onClick={() => setModal("preferences")}
                  >
                    <Icon name="settings" size={18} />
                  </button>
                </div>
                <div className="notification-list">
                  {[
                    {
                      id: "n1",
                      icon: "drop",
                      title: "Flooding reported nearby",
                      text: "A sample flooding report is 500 meters ahead. Consider a different route.",
                      color: "blue",
                      time: "10 min ago",
                    },
                    {
                      id: "n2",
                      icon: "warning",
                      title: "A heads-up for your route",
                      text: "Your demo route includes a reported damaged road.",
                      color: "orange",
                      time: "25 min ago",
                    },
                    {
                      id: "n3",
                      icon: "people",
                      title: "Your community is looking out",
                      text: "8 community members confirmed a sample road report.",
                      color: "teal",
                      time: "1 hour ago",
                    },
                    {
                      id: "n4",
                      icon: "check",
                      title: "A safer road, thanks to you",
                      text: "A sample hazard has been marked resolved.",
                      color: "teal",
                      time: "2 hours ago",
                    },
                  ]
                    .filter((n) => !deletedNotifications.includes(n.id))
                    .map((n) => (
                      <article
                        key={n.id}
                        className={`notification-card ${
                          notificationRead.includes(n.id) ? "read" : ""
                        }`}
                      >
                        <span className={`category-icon ${n.color}`}>
                          <Icon name={n.icon as IconName} />
                        </span>
                        <div>
                          <h3>{n.title}</h3>
                          <p>{n.text}</p>
                          <small>{n.time} · Demo notification</small>
                          <div>
                            <button
                              className="text-button"
                              onClick={() => {
                                setNotificationRead((old) => [...old, n.id])
                                n.id === "n2"
                                  ? setModal("routes")
                                  : openHazard(hazards[0])
                              }}
                            >
                              {n.id === "n2"
                                ? "View alternative route"
                                : "View location"}
                            </button>
                            {!notificationRead.includes(n.id) && (
                              <button
                                className="text-button"
                                onClick={() =>
                                  setNotificationRead((old) => [...old, n.id])
                                }
                              >
                                Mark read
                              </button>
                            )}
                          </div>
                        </div>
                        <button
                          className="icon-button"
                          aria-label="Delete notification"
                          onClick={() =>
                            setDeletedNotifications((old) => [...old, n.id])
                          }
                        >
                          <Icon name="trash" size={15} />
                        </button>
                      </article>
                    ))}
                </div>
                {deletedNotifications.length === 4 && (
                  <div className="empty-state">
                    <Icon name="bell" size={36} />
                    <h3>You’re all caught up.</h3>
                    <p>No notifications to show.</p>
                  </div>
                )}
                <button
                  className="emergency-link"
                  onClick={() => setModal("emergency")}
                >
                  <Icon name="heart" size={17} />
                  Need safety assistance?
                  <Icon name="arrow" size={16} />
                </button>
              </>
            )}
            {modal === "preferences" && (
              <>
                <div className="modal-eyebrow">STAY INFORMED, YOUR WAY</div>
                <h2>Notification preferences</h2>
                <p className="modal-subtitle">
                  These preferences apply to this prototype session.
                </p>
                {Object.entries(noticeSettings).map(([key, value]) => (
                  <label className="toggle-row" key={key}>
                    <div>
                      <strong>
                        {key === "nearby"
                          ? "Nearby hazard alerts"
                          : key === "routes"
                            ? "Route warnings & closures"
                            : "Community & report updates"}
                      </strong>
                      <span>
                        {key === "nearby"
                          ? "Hazards around your location"
                          : key === "routes"
                            ? "Conditions on your planned route"
                            : "Confirmations and resolution updates"}
                      </span>
                    </div>
                    <input
                      type="checkbox"
                      checked={value}
                      onChange={(e) =>
                        setNoticeSettings({
                          ...noticeSettings,
                          [key]: e.target.checked,
                        })
                      }
                    />
                    <span className="toggle-track" />
                  </label>
                ))}
                <button
                  className="primary full"
                  onClick={() => {
                    notify("Notification preferences saved for this session.")
                    setModal(null)
                  }}
                >
                  Save preferences
                </button>
              </>
            )}
            {modal === "edit-profile" && (
              <>
                <div className="modal-eyebrow">MAKE YOURSELF AT HOME</div>
                <h2>Edit your profile</h2>
                <form
                  onSubmit={(e) => {
                    e.preventDefault()
                    setModal(null)
                    notify("Profile updated for this session.")
                  }}
                >
                  <label className="field-label">
                    Full name
                    <input
                      required
                      value={profileName}
                      onChange={(e) => setProfileName(e.target.value)}
                    />
                  </label>
                  <label className="field-label">
                    Email address
                    <input
                      required
                      type="email"
                      value={profileEmail}
                      onChange={(e) => setProfileEmail(e.target.value)}
                    />
                  </label>
                  <label className="field-label">
                    Location
                    <input
                      value={profileLocation}
                      onChange={(e) => setProfileLocation(e.target.value)}
                    />
                  </label>
                  <button className="primary full" type="submit">
                    Save changes
                  </button>
                </form>
              </>
            )}
            {modal === "add-place" && (
              <>
                <div className="modal-eyebrow">KEEP IT CLOSE</div>
                <h2>Add a favorite place</h2>
                <form
                  onSubmit={(e) => {
                    e.preventDefault()
                    const data = new FormData(e.currentTarget)
                    const name = String(data.get("name")).trim()
                    if (saved.includes(name)) {
                      notify("This place is already saved.")
                      return
                    }
                    setSaved([...saved, name])
                    setModal(null)
                    notify("Favorite place added.")
                  }}
                >
                  <label className="field-label">
                    Place name
                    <input
                      required
                      name="name"
                      placeholder="e.g. My favorite café"
                    />
                  </label>
                  <label className="field-label">
                    Address
                    <input
                      required
                      name="address"
                      placeholder="Street, district, Phnom Penh"
                    />
                  </label>
                  <button className="primary full">
                    Save place
                    <Icon name="bookmark" size={17} />
                  </button>
                </form>
              </>
            )}
            {modal === "auth" && (
              <div className="auth-view">
                <Brand />
                <div className="auth-illustration">
                  <Icon name="route" size={52} />
                  <span>Your Journey, A Safer Way.</span>
                </div>
                <div className="auth-tabs">
                  {["Login", "Register"].map((t) => (
                    <button
                      className={authMode === t ? "active" : ""}
                      onClick={() => {
                        setAuthMode(t)
                        setAuthError("")
                      }}
                      key={t}
                    >
                      {t}
                    </button>
                  ))}
                </div>
                <h2>
                  {authMode === "Login"
                    ? "Welcome back."
                    : "Safer roads start with you."}
                </h2>
                <p className="muted">Demo only — no real account is created.</p>
                <form
                  onSubmit={(e) => {
                    e.preventDefault()
                    const data = new FormData(e.currentTarget)
                    if (
                      authMode === "Register" &&
                      data.get("password") !== data.get("confirm")
                    ) {
                      setAuthError("Passwords do not match. Please try again.")
                      return
                    }
                    if (authMode === "Register")
                      setProfileName(String(data.get("name")))
                    setModal(null)
                    notify(
                      authMode === "Login"
                        ? "Demo sign-in successful. No real authentication is connected."
                        : "Demo registration complete. No real account was created.",
                    )
                  }}
                >
                  {authMode === "Register" && (
                    <>
                      <label className="field-label">
                        Full name
                        <input required name="name" autoComplete="name" />
                      </label>
                      <label className="field-label">
                        Phone number
                        <input required type="tel" autoComplete="tel" />
                      </label>
                    </>
                  )}
                  <label className="field-label">
                    Email address
                    <input required type="email" autoComplete="email" />
                  </label>
                  <label className="field-label">
                    Password
                    <input
                      required
                      name="password"
                      type="password"
                      minLength={8}
                      autoComplete={
                        authMode === "Login"
                          ? "current-password"
                          : "new-password"
                      }
                    />
                  </label>
                  {authMode === "Register" && (
                    <label className="field-label">
                      Confirm password
                      <input
                        required
                        name="confirm"
                        type="password"
                        minLength={8}
                      />
                    </label>
                  )}
                  {authMode === "Login" ? (
                    <div className="auth-options">
                      <label>
                        <input type="checkbox" />
                        Remember me
                      </label>
                      <button
                        type="button"
                        className="text-button"
                        onClick={() => setModal("forgot")}
                      >
                        Forgot password?
                      </button>
                    </div>
                  ) : (
                    <label className="terms-check">
                      <input required type="checkbox" />I agree to the demo
                      terms & community guidelines.
                    </label>
                  )}
                  {authError && <p className="form-error">{authError}</p>}
                  <button className="primary full">
                    {authMode === "Login"
                      ? "Log in to demo"
                      : "Create demo account"}
                  </button>
                </form>
                <div className="auth-divider">or continue with</div>
                <button
                  className="secondary full"
                  onClick={() =>
                    notify(
                      "Google sign-in is not connected. Use the demo email form instead.",
                    )
                  }
                >
                  <Icon name="globe" size={18} />
                  Google
                </button>
                <button
                  className="text-button full"
                  onClick={() => setModal("otp")}
                >
                  Try phone verification
                </button>
              </div>
            )}
            {(modal === "forgot" || modal === "otp") && (
              <>
                <div className="modal-eyebrow">DEMO ACCOUNT FLOW</div>
                <h2>
                  {modal === "forgot"
                    ? "Reset your password"
                    : "Verify your phone"}
                </h2>
                <p className="modal-subtitle">
                  No messages are sent from this prototype.
                </p>
                <form
                  onSubmit={(e) => {
                    e.preventDefault()
                    notify(
                      modal === "forgot"
                        ? "Demo reset requested. No email has been sent."
                        : "Demo phone verified. No SMS was sent.",
                    )
                    setModal("auth")
                  }}
                >
                  <label className="field-label">
                    {modal === "forgot" ? "Email address" : "Phone number"}
                    <input
                      required
                      type={modal === "forgot" ? "email" : "tel"}
                    />
                  </label>
                  {modal === "otp" && (
                    <label className="field-label">
                      Demo verification code (123456)
                      <input required pattern="123456" placeholder="123456" />
                    </label>
                  )}
                  <button className="primary full">
                    {modal === "forgot"
                      ? "Request demo reset"
                      : "Verify demo code"}
                  </button>
                </form>
              </>
            )}
            {modal === "community" && (
              <>
                <div className="modal-eyebrow">PEOPLE MAKE THE DIFFERENCE</div>
                <h2>Safer roads. Together.</h2>
                <p className="modal-subtitle">
                  A community that looks out for each other, one useful report
                  at a time.
                </p>
                <div className="community-modal-stats">
                  <div>
                    <strong>2,480+</strong>
                    <span>Members</span>
                  </div>
                  <div>
                    <strong>1,286</strong>
                    <span>Resolved hazards</span>
                  </div>
                  <div>
                    <strong>94%</strong>
                    <span>Helpful contributions</span>
                  </div>
                </div>
                <h3>This month’s thoughtful contributors</h3>
                <p className="muted">
                  Sample rankings recognize confirmed, useful information.
                </p>
                {[
                  ["ML", "Malis Lim", "42 verified contributions"],
                  ["SK", "Sokha Kim", "36 verified contributions"],
                  ["VD", "Vannak Dara", "29 verified contributions"],
                ].map(([initial, name, sub], i) => (
                  <div className="contributor" key={name}>
                    <strong className="contributor-rank">0{i + 1}</strong>
                    <span className="avatar">{initial}</span>
                    <div>
                      <strong>{name}</strong>
                      <p>{sub}</p>
                    </div>
                    <Icon name="shield" size={21} />
                  </div>
                ))}
                <div className="info-banner">
                  <Icon name="heart" />
                  <p>
                    Accuracy over volume. Points are awarded for verified,
                    helpful updates — never excessive or unverified reporting.
                  </p>
                </div>
                <button className="primary full" onClick={openReport}>
                  Make a helpful contribution
                  <Icon name="plus" size={17} />
                </button>
              </>
            )}
            {modal === "emergency" && (
              <>
                <div className="modal-eyebrow">PERSONAL SAFETY</div>
                <h2>Your safety comes first.</h2>
                <p className="modal-subtitle">
                  If you’re in immediate danger, stop in a safe place and
                  contact locally verified emergency services.
                </p>
                <div className="warning-banner">
                  <Icon name="warning" />
                  This prototype cannot call emergency services, send messages,
                  or share your live GPS location. Do not rely on it in an
                  emergency.
                </div>
                <div className="settings-list">
                  <button
                    onClick={() =>
                      notify(
                        "Use your phone’s native dialer and a locally verified emergency number. No call was placed.",
                      )
                    }
                  >
                    <Icon name="heart" />
                    <span>Emergency call guidance</span>
                    <Icon name="chevron" />
                  </button>
                  <button
                    onClick={() => {
                      navigator.clipboard?.writeText(
                        "Demo location: Street 163, Phnom Penh, Cambodia",
                      )
                      notify(
                        "Demo location copied — this is not your live GPS location.",
                      )
                    }}
                  >
                    <Icon name="share" />
                    <span>Copy sample location</span>
                    <Icon name="chevron" />
                  </button>
                  <button
                    onClick={() =>
                      notify(
                        "Use your phone’s messaging app to send your real location to a trusted contact. Nothing has been sent.",
                      )
                    }
                  >
                    <Icon name="people" />
                    <span>Send location to trusted contact</span>
                    <Icon name="chevron" />
                  </button>
                  <button
                    onClick={() => {
                      setDestination("Nearby hospital, Phnom Penh")
                      setModal("routes")
                    }}
                  >
                    <Icon name="location" />
                    <span>Find nearby assistance (demo)</span>
                    <Icon name="chevron" />
                  </button>
                </div>
              </>
            )}
            {modal === "language" && (
              <>
                <div className="modal-eyebrow">FEEL AT HOME</div>
                <h2>Choose your language</h2>
                <p className="modal-subtitle">
                  Khmer support is previewed in the main navigation and
                  homepage. Detailed prototype flows are in English.
                </p>
                {[
                  ["EN", "English"],
                  ["KH", "ភាសាខ្មែរ"],
                ].map(([code, label]) => (
                  <button
                    key={code}
                    className={`language-option ${
                      language === code ? "active" : ""
                    }`}
                    onClick={() => {
                      setLanguage(code)
                      setModal(null)
                    }}
                  >
                    <Icon name="globe" />
                    {label}
                    {language === code && <Icon name="check" />}
                  </button>
                ))}
              </>
            )}
            {[
              "about",
              "privacy",
              "guidelines",
              "help",
              "tips",
              "legend",
            ].includes(modal) && (
              <>
                <div className="modal-eyebrow">YOUR JOURNEY, A SAFER WAY.</div>
                <h2>
                  {
                    {
                      about: "Awareness makes a difference.",
                      privacy: "Your privacy matters.",
                      guidelines: "A community built on trust.",
                      help: "A little help along the way.",
                      tips: "Before you head out.",
                      legend: "Understand your safety map.",
                    }[modal]
                  }
                </h2>
                <p className="modal-subtitle">
                  {
                    {
                      about:
                        "Making every journey safer through community-powered road awareness and intelligent navigation.",
                      privacy:
                        "This is a self-contained interactive prototype. Reports, profile edits, preferences, and evidence are kept in memory for this browser session. Reloading resets the demo. Uploaded evidence is not sent to a server.",
                      guidelines:
                        "Share what you have directly observed. Be accurate, respectful, and mindful of others’ privacy. Confirm only hazards you can genuinely verify. Never report while driving.",
                      help: "Search for a place to compare sample routes. Tap map markers to read road reports. Use Report a hazard to share a sample report in five simple steps.",
                      tips: "Check report timestamps. Plan a route before setting off. Avoid driving through floodwater. Wear a helmet or seatbelt. Keep your phone away while moving.",
                      legend:
                        "Teal lines indicate a recommended safer route, not a safety guarantee. Blue markers show flooding, orange shows road damage or construction, navy shows poor lighting, and red indicates high-risk hazards.",
                    }[modal]
                  }
                </p>
                <div className="info-banner">
                  <Icon name="shield" />
                  <p>
                    All maps, reports, scores, and recommendations are
                    illustrative. KhmerWay is not connected to live maps, GPS,
                    emergency services, or AI.
                  </p>
                </div>
                <div className="settings-list">
                  <button
                    onClick={() => {
                      setModal(null)
                      setAssistant(true)
                    }}
                  >
                    <Icon name="spark" />
                    <span>Ask the demo assistant</span>
                    <Icon name="chevron" size={16} />
                  </button>
                  <button onClick={() => setModal("emergency")}>
                    <Icon name="heart" />
                    <span>Safety & emergency guidance</span>
                    <Icon name="chevron" size={16} />
                  </button>
                </div>
                <button className="primary full" onClick={() => setModal(null)}>
                  Got it
                  <Icon name="check" size={16} />
                </button>
              </>
            )}
          </section>
        </div>
      )}
      {toast && (
        <div className="toast" role="status">
          <span>
            <Icon name="check" size={17} />
          </span>
          {toast}
          <button
            aria-label="Dismiss notification"
            onClick={() => setToast("")}
          >
            <Icon name="close" size={16} />
          </button>
        </div>
      )}
    </div>
  )
}

function PageHeading({
  eyebrow,
  title,
  text,
}: {
  eyebrow: string
  title: string
  text: string
}) {
  return (
    <section className="page-heading standalone">
      <div>
        <div className="eyebrow">
          <span />
          {eyebrow}
        </div>
        <h1>{title}</h1>
        <p>{text}</p>
      </div>
    </section>
  )
}

export default App
