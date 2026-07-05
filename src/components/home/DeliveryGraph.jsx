import { deliveryMetricValues } from "../../data/content";
import { useLanguage } from "../../context/LanguageContext";

export function DeliveryGraph() {
  const { t } = useLanguage();
  const metrics = t.metrics.map((metric, index) => ({
    ...metric,
    value: deliveryMetricValues[index]
  }));

  const chart = {
    width: 560,
    height: 260,
    left: 44,
    right: 22,
    top: 26,
    bottom: 52
  };
  const plotWidth = chart.width - chart.left - chart.right;
  const plotHeight = chart.height - chart.top - chart.bottom;
  const minValue = 65;
  const maxValue = 95;
  const xFor = (index) => chart.left + (plotWidth / (metrics.length - 1)) * index;
  const yFor = (value) => chart.top + ((maxValue - value) / (maxValue - minValue)) * plotHeight;
  const points = metrics.map((metric, index) => `${xFor(index)},${yFor(metric.value)}`).join(" ");
  const areaPath = `M ${chart.left} ${chart.top + plotHeight} L ${points.replaceAll(",", " ")} L ${chart.left + plotWidth} ${chart.top + plotHeight} Z`;

  return (
    <section className="graph-section reveal-on-scroll">
      <div className="graph-copy">
        <p className="eyebrow">{t.graph.eyebrow}</p>
        <h2>{t.graph.title}</h2>
        <p>{t.graph.text}</p>
      </div>
      <div className="graph-card">
        <div className="graph-card-header">
          <span>{t.graph.readinessScore}</span>
          <strong>{t.graph.transformationHealth}</strong>
        </div>
        <svg viewBox={`0 0 ${chart.width} ${chart.height}`} role="img" aria-label={t.graph.transformationHealth}>
          <defs>
            <linearGradient id="graphGradient" x1="0" x2="1" y1="0" y2="0">
              <stop offset="0%" stopColor="#00D2FF" />
              <stop offset="58%" stopColor="#3A7BD5" />
              <stop offset="100%" stopColor="#9D50BB" />
            </linearGradient>
            <linearGradient id="areaGradient" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#00D2FF" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#00D2FF" stopOpacity="0" />
            </linearGradient>
          </defs>
          {[95, 85, 75, 65].map((value) => (
            <g key={value}>
              <line x1={chart.left} x2={chart.left + plotWidth} y1={yFor(value)} y2={yFor(value)} className="grid-lines" />
              <text x={chart.left - 12} y={yFor(value) + 4} className="axis-label" textAnchor="end">{value}</text>
            </g>
          ))}
          <path d={areaPath} className="graph-area" />
          <polyline points={points} className="graph-line" />
          {metrics.map((metric, index) => (
            <g key={metric.label}>
              <circle cx={xFor(index)} cy={yFor(metric.value)} r="7" className="graph-dot" />
              <text x={xFor(index)} y={chart.top + plotHeight + 28} className="x-label" textAnchor="middle">{metric.label}</text>
            </g>
          ))}
        </svg>
        <div className="metric-row">
          {metrics.map((metric) => (
            <div key={metric.label}>
              <strong>{metric.value}%</strong>
              <span>{metric.label}</span>
              <small>{metric.detail}</small>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
