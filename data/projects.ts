export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  summary: string;
  tags: string[];
  metrics: { value: string; label: string; note: string }[];
  background: string;
  challenges: string[];
  architecture: { title: string; text: string }[];
  implementations: { title: string; items: string[] }[];
  results: string[];
  accent: "blue" | "cyan" | "violet";
};

export const projects: Project[] = [
  {
    slug: "hive-control-platform",
    title: "蜂巢管控平台",
    subtitle: "面向大规模设备管理与实时视频监控的综合平台",
    summary:
      "通过微前端架构整合设备管理、视频中心、配置中心与用户权限等多个业务模块，实现设备统一接入、集中监控与高效运维。",
    tags: ["micro-app", "Jessibuca", "Web Bluetooth", "IndexedDB", "Node.js", "ECharts"],
    metrics: [
      { value: "1000+", label: "设备统一管理", note: "支撑大规模设备接入" },
      { value: "30%", label: "运维效率提升", note: "整合分散业务流程" },
      { value: "多模块", label: "独立部署", note: "各模块独立演进" },
      { value: "低延迟", label: "实时视频", note: "远程监控稳定播放" },
    ],
    background:
      "随着设备规模持续增长，原有设备管理方式存在分散、低效、难维护等问题。不同类型设备的配置、状态查看、远程监控与运维流程分布在多个系统或工具中，缺少统一的平台化管理能力。",
    challenges: [
      "设备、配置、视频等业务模块耦合严重",
      "实时视频播放对延迟和稳定性要求高",
      "蓝牙直连与十六进制数据通信复杂",
      "多项目发布与版本管理成本较高",
    ],
    architecture: [
      { title: "主应用 Portal", text: "统一登录、权限、菜单路由与公共布局" },
      { title: "设备中心", text: "设备接入、状态监控与远程控制" },
      { title: "视频中心", text: "实时视频、回放与低延迟播放" },
      { title: "配置中心", text: "参数配置、策略管理与版本下发" },
      { title: "用户中心", text: "组织、角色与细粒度权限治理" },
    ],
    implementations: [
      { title: "微前端架构", items: ["micro-app 主子应用集成", "独立开发与部署", "统一公共能力"] },
      { title: "视频与通信", items: ["Jessibuca 视频流", "Web Bluetooth 直连", "本地数据缓存"] },
      { title: "工程化", items: ["Node.js 自动打包", "Tag 版本管理", "多环境配置"] },
    ],
    results: [
      "实现 1000+ 设备统一管理与实时视频能力",
      "平台运维效率提升约 30%",
      "模块独立部署，系统可维护性显著提升",
      "平台化能力支持新项目快速复用与接入",
    ],
    accent: "blue",
  },
  {
    slug: "tunnel-digital-twin",
    title: "全息隧道数字孪生系统",
    subtitle: "基于三维可视化的隧道实时监测与安全预警系统",
    summary:
      "通过三维可视化技术还原隧道运行状态，融合传感器、监控和业务数据，帮助监管人员识别异常事件并提升应急响应效率。",
    tags: ["Cesium.js", "Three.js", "3D 可视化", "实时数据", "事件预警"],
    metrics: [
      { value: "3D", label: "场景实时可视化", note: "还原隧道空间状态" },
      { value: "实时", label: "数据驱动", note: "动态映射通行状态" },
      { value: "预警", label: "异常定位", note: "辅助安全研判" },
      { value: "提效", label: "应急响应", note: "强化监管决策" },
    ],
    background:
      "传统交通隧道监控依赖二维画面、分散数据和人工研判，难以直观反映内部实时通行状态。项目将空间、车辆、传感器和监控信息融合到统一三维场景中。",
    challenges: ["三维场景真实还原", "实时数据驱动场景变化", "异常事件可视化表达", "性能与交互体验平衡"],
    architecture: [
      { title: "三维可视化层", text: "承载场景、模型与交互呈现" },
      { title: "数据接入层", text: "汇聚传感器、视频与业务接口" },
      { title: "状态建模层", text: "将实时数据映射为场景对象状态" },
      { title: "事件预警层", text: "异常识别、定位与可视化表达" },
    ],
    implementations: [
      { title: "空间场景", items: ["Cesium.js 地理空间", "Three.js 模型交互", "场景分级加载"] },
      { title: "数据映射", items: ["车辆与设备对象建模", "实时状态同步", "数据驱动渲染"] },
      { title: "异常表达", items: ["颜色与标记", "路径高亮", "事件弹窗联动"] },
    ],
    results: ["实现隧道运行状态三维动态可视化", "支持异常事件实时预警与定位", "提升突发事件响应效率", "增强通行安全管理能力"],
    accent: "cyan",
  },
  {
    slug: "smart-bank-branch",
    title: "银行智慧网点系统",
    subtitle: "面向银行网点运营、安防预警与数据可视化的综合系统",
    summary:
      "围绕区域地图、数据看板、安防预警、权限菜单和移动端体验，将分散的多网点数据集中呈现与管理。",
    tags: ["LeafletJS", "ECharts", "WebSocket", "数据大屏", "权限配置", "移动端优化"],
    metrics: [
      { value: "多网点", label: "统一管理", note: "区域状态集中呈现" },
      { value: "40%", label: "加载性能提升", note: "移动端列表优化" },
      { value: "地图+", label: "图表分析", note: "多维运营视角" },
      { value: "实时", label: "预警联动", note: "缩短处理链路" },
    ],
    background:
      "银行网点数量多、区域分布广，业务、安防和运营数据来源分散。管理人员难以快速掌握多个网点实时状态，预警信息处理链路相对滞后。",
    challenges: ["多网点数据集中展示", "复杂数据大屏表达", "灵活的权限与菜单配置", "移动端性能优化"],
    architecture: [
      { title: "地图可视化", text: "区域地图、网点标记与状态展示" },
      { title: "数据大屏", text: "运营、安防与预警数据分析" },
      { title: "预警联动", text: "实时状态推送与事件处理" },
      { title: "权限菜单", text: "配置化角色、菜单与访问控制" },
      { title: "移动端", text: "高性能列表与轻量交互体验" },
    ],
    implementations: [
      { title: "地图与图表", items: ["LeafletJS 区域地图", "ECharts 多维图表", "数据大屏适配"] },
      { title: "实时能力", items: ["WebSocket 状态更新", "预警信息联动", "事件处理闭环"] },
      { title: "体验与协作", items: ["移动端列表优化", "权限菜单配置化", "Code Review"] },
    ],
    results: ["服务多个分行网点统一管理与监控", "提升集中展示和运营分析能力", "手机端列表加载速度提升约 40%", "推动团队评审与技术难点攻关"],
    accent: "violet",
  },
];

export const getProject = (slug: string) => projects.find((project) => project.slug === slug);
