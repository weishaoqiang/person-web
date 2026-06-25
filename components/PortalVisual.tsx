import { SpriteIcon } from "@/components/ui";

const nodes = [
  { label: "Device Center", sub: "设备管理", sprite: [3, 0], pos: "left-[38%] top-[2%] -translate-x-1/2" },
  { label: "Dashboard", sub: "数据看板", sprite: [0, 3], pos: "left-[1%] top-[34%]" },
  { label: "Video Center", sub: "视频中心", sprite: [4, 2], pos: "right-[1%] top-[23%]" },
  { label: "Config Center", sub: "配置中心", sprite: [3, 2], pos: "left-[24%] bottom-[2%] -translate-x-1/2" },
  { label: "User Center", sub: "用户中心", sprite: [0, 1], pos: "right-[3%] bottom-[11%]" },
];

export function PortalVisual() {
  return (
    <div className="relative mx-auto aspect-[1.16] w-full max-w-[570px] overflow-hidden">
      {nodes.map(({ label, sub, sprite, pos }) => <div key={label} className={`absolute z-30 flex w-[108px] items-center gap-1.5 rounded-md border border-blue-400/25 bg-[#071122]/95 p-2 shadow-[0_0_28px_rgba(37,99,235,.12)] sm:w-[142px] sm:gap-2.5 sm:rounded-lg sm:p-3 ${pos}`}><span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-blue-500/10 sm:h-8 sm:w-8"><SpriteIcon col={sprite[0]} row={sprite[1]} className="h-6 w-6 sm:h-7 sm:w-7" /></span><span><strong className="block whitespace-nowrap text-[8px] text-white sm:text-[10px]">{label}</strong><small className="mt-0.5 block text-[7px] text-slate-500 sm:mt-1 sm:text-[9px]">{sub}</small></span></div>)}
    </div>
  );
}
