const escape = (text) => String(text).replace(/[&<>"']/g, (char) => `&#${char.charCodeAt(0)};`);

function frame(title, description, body, height = 250) {
  return `<svg class="chart-svg" viewBox="0 0 720 ${height}" role="img" aria-label="${escape(description)}" xmlns="http://www.w3.org/2000/svg">
    <title>${escape(title)}</title>
    <line x1="48" y1="${height - 44}" x2="700" y2="${height - 44}" class="chart-baseline"/>
    ${body}
  </svg>`;
}

export function barChart(title, data, { format = (item) => item.display, color = 'navy' } = {}) {
  const width = 652 / data.length;
  const max = Math.max(...data.map((item) => item.value)) || 1;
  const body = data.map((item, index) => {
    const barHeight = (item.value / max) * 145;
    const x = 58 + index * width + width * 0.22;
    const y = 190 - barHeight;
    return `<rect class="bar ${color}" x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${(width * 0.56).toFixed(1)}" height="${barHeight.toFixed(1)}" rx="5"/>
      <text class="chart-value" x="${(x + width * 0.28).toFixed(1)}" y="${(y - 10).toFixed(1)}" text-anchor="middle">${escape(format(item))}</text>
      <text class="chart-label" x="${(x + width * 0.28).toFixed(1)}" y="218" text-anchor="middle">${escape(item.label)}</text>`;
  }).join('');
  return frame(title, `${title}: ${data.map((item) => `${item.label} ${format(item)}`).join(', ')}`, body);
}

export function lineChart(title, data, { format = (item) => item.display } = {}) {
  const width = 652 / Math.max(data.length - 1, 1);
  const min = Math.min(...data.map((item) => item.value));
  const max = Math.max(...data.map((item) => item.value));
  const spread = max - min || 1;
  const points = data.map((item, index) => ({
    x: 52 + index * width,
    y: 170 - ((item.value - min) / spread) * 90,
    item,
  }));
  const path = points.map((point, index) => `${index ? 'L' : 'M'} ${point.x.toFixed(1)} ${point.y.toFixed(1)}`).join(' ');
  const marks = points.map(({ x, y, item }) => `<circle class="line-dot" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="5"/>
    <text class="chart-value" x="${x.toFixed(1)}" y="${(y - 14).toFixed(1)}" text-anchor="middle">${escape(format(item))}</text>
    <text class="chart-label" x="${x.toFixed(1)}" y="218" text-anchor="middle">${escape(item.label)}</text>`).join('');
  return frame(title, `${title}: ${data.map((item) => `${item.label} ${format(item)}`).join(', ')}`,
    `<path class="line-path" d="${path}"/>${marks}`);
}

export function horizontalBarChart(title, data, { format = (item) => item.display, color = 'navy' } = {}) {
  const max = Math.max(...data.map((item) => item.value)) || 1;
  const rowHeight = 42;
  const height = Math.max(130, data.length * rowHeight + 48);
  const body = data.map((item, index) => {
    const y = 25 + index * rowHeight;
    const barWidth = (item.value / max) * 400;
    return `<text class="chart-label h-label" x="48" y="${y + 17}">${escape(item.label)}</text>
      <rect class="bar ${color}" x="230" y="${y}" width="${barWidth.toFixed(1)}" height="24" rx="4"/>
      <text class="chart-value h-value" x="${Math.min(242 + barWidth, 675).toFixed(1)}" y="${y + 17}">${escape(format(item))}</text>`;
  }).join('');
  return frame(title, `${title}: ${data.map((item) => `${item.label} ${format(item)}`).join(', ')}`, body, height);
}
