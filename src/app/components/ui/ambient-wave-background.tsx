import { useId } from "react";
import { cn } from "./utils";

type AmbientWaveBackgroundProps = {
  className?: string;
};

export function AmbientWaveBackground({ className }: AmbientWaveBackgroundProps) {
  const id = useId().replace(/:/g, "");
  const farWaveId = `ambient-wave-far-${id}`;
  const midWaveId = `ambient-wave-mid-${id}`;
  const nearWaveId = `ambient-wave-near-${id}`;
  const crestWaveId = `ambient-wave-crest-${id}`;
  const crestWaveIdSoft = `ambient-wave-crest-soft-${id}`;

  return (
    <div className={cn("ambient-wave-bg", className)} aria-hidden="true">
      <div className="ambient-wave-bg__aurora ambient-wave-bg__aurora--top" />
      <div className="ambient-wave-bg__aurora ambient-wave-bg__aurora--left" />
      <div className="ambient-wave-bg__aurora ambient-wave-bg__aurora--right" />

      <svg
        className="ambient-wave-bg__wave ambient-wave-bg__wave--far"
        viewBox="0 0 1440 420"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id={farWaveId} x1="0%" y1="0%" x2="100%" y2="20%">
            <stop offset="0%" stopColor="#5ea5d8" stopOpacity="0.14" />
            <stop offset="50%" stopColor="#93d5ff" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#4b8cc2" stopOpacity="0.12" />
          </linearGradient>
        </defs>
        <path
          d="M0,265 C170,210 330,310 515,260 C695,210 870,168 1050,224 C1215,274 1325,288 1440,250 L1440,420 L0,420 Z"
          fill={`url(#${farWaveId})`}
        />
      </svg>

      <svg
        className="ambient-wave-bg__wave ambient-wave-bg__wave--mid"
        viewBox="0 0 1440 420"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id={midWaveId} x1="8%" y1="0%" x2="90%" y2="28%">
            <stop offset="0%" stopColor="#4b90cb" stopOpacity="0.2" />
            <stop offset="48%" stopColor="#78bce6" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#3e7ab1" stopOpacity="0.18" />
          </linearGradient>
        </defs>
        <path
          d="M0,292 C130,214 322,324 500,276 C682,228 835,210 1008,242 C1180,274 1306,334 1440,286 L1440,420 L0,420 Z"
          fill={`url(#${midWaveId})`}
        />
      </svg>

      <svg
        className="ambient-wave-bg__wave ambient-wave-bg__wave--near"
        viewBox="0 0 1440 420"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id={nearWaveId} x1="2%" y1="0%" x2="100%" y2="30%">
            <stop offset="0%" stopColor="#356ea3" stopOpacity="0.28" />
            <stop offset="52%" stopColor="#6cb5e5" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#2f6397" stopOpacity="0.26" />
          </linearGradient>
        </defs>
        <path
          d="M0,325 C165,260 330,340 510,302 C682,266 856,250 1030,286 C1188,320 1294,352 1440,320 L1440,420 L0,420 Z"
          fill={`url(#${nearWaveId})`}
        />
      </svg>

      <svg
        className="ambient-wave-bg__crest"
        viewBox="0 0 1440 220"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id={crestWaveId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#8ed8ff" stopOpacity="0.35" />
            <stop offset="45%" stopColor="#d6f2ff" stopOpacity="0.52" />
            <stop offset="100%" stopColor="#82cfff" stopOpacity="0.35" />
          </linearGradient>
        </defs>
        <path
          d="M0,150 C160,96 330,190 514,145 C700,100 860,84 1030,122 C1210,164 1310,186 1440,138"
          fill="none"
          stroke={`url(#${crestWaveId})`}
          strokeWidth="3"
          strokeLinecap="round"
        />
      </svg>

      <svg
        className="ambient-wave-bg__crest ambient-wave-bg__crest--soft"
        viewBox="0 0 1440 220"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id={crestWaveIdSoft} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#7ecbff" stopOpacity="0.24" />
            <stop offset="50%" stopColor="#c9ecff" stopOpacity="0.42" />
            <stop offset="100%" stopColor="#75c2ff" stopOpacity="0.24" />
          </linearGradient>
        </defs>
        <path
          d="M0,168 C190,128 350,210 530,170 C718,130 876,122 1046,150 C1224,178 1320,198 1440,164"
          fill="none"
          stroke={`url(#${crestWaveIdSoft})`}
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>

      <div className="ambient-wave-bg__grain" />
      <div className="ambient-wave-bg__vignette" />
    </div>
  );
}
