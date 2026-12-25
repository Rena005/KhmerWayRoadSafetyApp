import { useState } from "react"
import { Icon } from "./Icon"

export function Brand({ small = false }: { small?: boolean }) {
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
