import { useEffect, useRef, useState, type ReactNode } from "react"
import {
  categories,
  destinations,
  floodPhoto,
  initialHazards,
  routes,
} from "./assets/constants"
import { Brand } from "./components/Brand"
import { Icon } from "./components/Icon"
import { SafetyMap } from "./components/SafetyMap"
import { useAuth } from "./hooks/useAuth"
import {
  addSavedPlace,
  confirmHazard,
  createHazard,
  fetchComments,
  fetchHazards,
  fetchMe,
  postComment,
  removeSavedPlace,
  updateHazardStatus,
  updateMe,
  updateNotificationPrefs,
  type CommentItem,
  type SavedPlaceItem,
} from "./services/api"
import type { Hazard, IconName } from "./types/khmerway"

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
  const { firebaseUser, isAuthenticated, signInWithGoogle, signOut } = useAuth()
  const [savedPlaceRecords, setSavedPlaceRecords] = useState<SavedPlaceItem[]>([])
  const [remoteComments, setRemoteComments] = useState<CommentItem[]>([])
  const [comment, setComment] = useState("")
  const [comments, setComments] = useState<string[]>([])
  const fileInput = useRef<HTMLInputElement>(null)
  const modalRef = useRef<HTMLElement>(null)
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  useEffect(() => {
    let active = true
    fetchHazards()
      .then((items) => {
        if (active && items.length > 0) setHazards(items)
      })
      .catch((error) => {
        console.error("Failed to fetch hazards:", error)
      })
    return () => {
      active = false
    }
  }, [firebaseUser?.uid])
  useEffect(() => {
    let active = true
    if (!firebaseUser) {
      setSavedPlaceRecords([])
      return () => {
        active = false
      }
    }
    fetchMe()
      .then(({ user, preferences, savedPlaces }) => {
        if (!active) return
        setProfileName(user.displayName)
        setProfileEmail(user.email)
        setProfileLocation(user.location)
        setNoticeSettings(preferences)
        setSavedPlaceRecords(savedPlaces)
        if (savedPlaces.length > 0) {
          setSaved(savedPlaces.map((p) => p.name))
        }
      })
      .catch((error) => {
        console.error("Failed to load account profile:", error)
      })
    return () => {
      active = false
    }
  }, [firebaseUser?.uid])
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
    setRemoteComments([])
    setModal("hazard")
    fetchComments(h.id)
      .then((items) => setRemoteComments(items))
      .catch((error) => console.error("Failed to load comments:", error))
  }
  async function updateHazard(status: string, isCommunityConfirm = false) {
    if (!activeHazard) return
    if (!isAuthenticated) {
      setModal("auth")
      notify("Please sign in with Google to update road reports.")
      return
    }
    try {
      let updated: Hazard
      if (isCommunityConfirm) {
        const result = await confirmHazard(activeHazard.id)
        updated = result.hazard
        if (result.alreadyConfirmed) {
          notify("You have already confirmed this report.")
          setActiveHazard(updated)
          return
        }
      } else {
        updated = await updateHazardStatus(activeHazard.id, status)
      }
      setHazards((old) => old.map((h) => (h.id === updated.id ? updated : h)))
      setActiveHazard(updated)
      notify(
        status === "Resolved"
          ? "Resolution saved. Thank you for the update."
          : status === "Rejected"
            ? "Report marked as rejected."
            : "Your community confirmation was saved.",
      )
    } catch (error) {
      notify(
        error instanceof Error
          ? error.message
          : "Unable to update this report right now.",
      )
    }
  }
  async function submitReport() {
    if (!isAuthenticated) {
      setModal("auth")
      notify("Please sign in with Google before submitting a hazard report.")
      return
    }
    try {
      const safeEvidence = photos.filter(
        (p) => p.url.startsWith("https://") || p.url.startsWith("http://"),
      )
      const created = await createHazard({
        title: categories[reportCategory ?? 0].name,
        location: reportLocation,
        category: reportCategory ?? 0,
        severity,
        description,
        notes: reportNotes,
        observedAt: reportDate,
        accessible,
        evidence: safeEvidence,
        x: pickedPoint.x,
        y: pickedPoint.y,
      })
      setHazards((old) => [created, ...old])
      setReportId(created.id)
      setStep(6)
    } catch (error) {
      notify(
        error instanceof Error
          ? error.message
          : "Unable to submit report right now.",
      )
    }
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
            <div className="avatar">
              {profileName
                .split(" ")
                .filter(Boolean)
                .slice(0, 2)
                .map((part) => part[0]?.toUpperCase() ?? "")
                .join("") || "KW"}
            </div>
            <div>
              <strong>{profileName}</strong>
              <span>{isAuthenticated ? "Signed in" : "Guest view"}</span>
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
                            onClick={async () => {
                              const match = savedPlaceRecords.find(
                                (p) => p.name === s,
                              )
                              if (isAuthenticated && match) {
                                try {
                                  await removeSavedPlace(match.id)
                                  setSavedPlaceRecords((old) =>
                                    old.filter((p) => p.id !== match.id),
                                  )
                                } catch (error) {
                                  notify(
                                    error instanceof Error
                                      ? error.message
                                      : "Unable to remove saved place.",
                                  )
                                  return
                                }
                              }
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
                      <button
                        onClick={async () => {
                          if (isAuthenticated) {
                            await signOut()
                            notify("Signed out successfully.")
                          } else {
                            setModal("auth")
                          }
                        }}
                      >
                        <Icon name="logout" />
                        <span>
                          {isAuthenticated ? "Sign out" : "Sign in with Google"}
                        </span>
                        <Icon name="chevron" size={16} />
                      </button>
                      <button onClick={() => go("Admin")}>
                        <Icon name="chart" />
                        <span>Admin workspace</span>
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
                      onClick={async () => {
                        await updateHazard("Confirmed", true)
                        setConfirmedReports((old) =>
                          old.includes(activeHazard.id)
                            ? old
                            : [...old, activeHazard.id],
                        )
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
                  {remoteComments.map((c) => (
                    <div className="sample-comment" key={c.id}>
                      <span className="avatar">
                        {c.authorName.slice(0, 2).toUpperCase()}
                      </span>
                      <div>
                        <strong>{c.authorName}</strong>
                        <p>{c.content}</p>
                        <small>{c.createdAt}</small>
                      </div>
                    </div>
                  ))}
                  {comments.map((c, i) => (
                    <div className="sample-comment" key={i}>
                      <span className="avatar">SD</span>
                      <div>
                        <strong>{profileName}</strong>
                        <p>{c}</p>
                        <small>Just now</small>
                      </div>
                    </div>
                  ))}
                  <form
                    className="comment-form"
                    onSubmit={async (e) => {
                      e.preventDefault()
                      if (!comment.trim()) return
                      if (!isAuthenticated) {
                        setModal("auth")
                        notify("Please sign in with Google to post updates.")
                        return
                      }
                      try {
                        const created = await postComment(
                          activeHazard.id,
                          comment.trim(),
                        )
                        setRemoteComments((old) => [...old, created])
                        setComment("")
                      } catch (error) {
                        notify(
                          error instanceof Error
                            ? error.message
                            : "Unable to post comment right now.",
                        )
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
                  Only confirm if you have observed the road yourself. Marking
                  this report resolved updates it for the community.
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
                  onClick={async () => {
                    if (isAuthenticated) {
                      try {
                        const savedPrefs =
                          await updateNotificationPrefs(noticeSettings)
                        setNoticeSettings(savedPrefs)
                      } catch (error) {
                        notify(
                          error instanceof Error
                            ? error.message
                            : "Unable to save preferences.",
                        )
                        return
                      }
                    }
                    notify("Notification preferences saved.")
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
                  onSubmit={async (e) => {
                    e.preventDefault()
                    if (isAuthenticated) {
                      try {
                        const updated = await updateMe({
                          displayName: profileName,
                          email: profileEmail,
                          location: profileLocation,
                        })
                        setProfileName(updated.displayName)
                        setProfileEmail(updated.email)
                        setProfileLocation(updated.location)
                      } catch (error) {
                        notify(
                          error instanceof Error
                            ? error.message
                            : "Unable to update profile.",
                        )
                        return
                      }
                    }
                    setModal(null)
                    notify("Profile updated.")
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
                  onSubmit={async (e) => {
                    e.preventDefault()
                    const data = new FormData(e.currentTarget)
                    const name = String(data.get("name")).trim()
                    const address = String(data.get("address")).trim()
                    if (saved.includes(name)) {
                      notify("This place is already saved.")
                      return
                    }
                    if (isAuthenticated) {
                      try {
                        const created = await addSavedPlace(name, address)
                        setSavedPlaceRecords((old) => [created, ...old])
                      } catch (error) {
                        notify(
                          error instanceof Error
                            ? error.message
                            : "Unable to save place.",
                        )
                        return
                      }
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
                <h2>Safer roads start with you.</h2>
                <p className="muted">
                  Sign in with your Google account to submit road reports,
                  confirm hazards, post updates, and sync saved places across
                  sessions.
                </p>
                <button
                  className="primary full"
                  onClick={async () => {
                    try {
                      await signInWithGoogle()
                      setModal(null)
                      notify("Signed in with Google.")
                    } catch (error) {
                      notify(
                        error instanceof Error
                          ? error.message
                          : "Google sign-in failed. Please try again.",
                      )
                    }
                  }}
                >
                  <Icon name="globe" size={18} />
                  Continue with Google
                </button>
                <p className="muted" style={{ marginTop: 12, textAlign: "center" }}>
                  Need email/password or phone sign-in? Enable those providers
                  in your Firebase Console authentication settings.
                </p>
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
