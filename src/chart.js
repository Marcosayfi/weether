/**
 * Weether - Custom Canvas Temperature Trend Chart
 * Draws a sharp, smooth, gradient-filled Bezier curve of hourly temperatures
 */

export function drawTemperatureChart(canvas, hourlyData, isCelsius = true) {
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // Retrieve theme values from computed CSS styles
  const style = getComputedStyle(document.body);
  const accentColor = style.getPropertyValue('--theme-accent').trim() || '#ffb800';
  const textColor = style.getPropertyValue('--text-primary').trim() || '#ffffff';
  
  // Format hourly details (take the next 8 hours)
  const dataPoints = hourlyData.slice(0, 8).map(item => ({
    time: item.time,
    temp: item.temp
  }));

  if (dataPoints.length === 0) return;

  // Handle High-DPI screens (Retina) for crisp lines & text
  const dpr = window.devicePixelRatio || 1;
  const rect = canvas.getBoundingClientRect();
  
  // Set internal resolution
  canvas.width = rect.width * dpr;
  canvas.height = rect.height * dpr;
  
  // Scale drawing context to match
  ctx.scale(dpr, dpr);

  const width = rect.width;
  const height = rect.height;

  // Margins
  const paddingLeft = 30;
  const paddingRight = 30;
  const paddingTop = 30;
  const paddingBottom = 25;

  const chartWidth = width - paddingLeft - paddingRight;
  const chartHeight = height - paddingTop - paddingBottom;

  // Find min/max temperature for scaling Y axis
  const temps = dataPoints.map(p => p.temp);
  const maxTemp = Math.max(...temps);
  const minTemp = Math.min(...temps);
  const tempRange = maxTemp - minTemp || 1; // Avoid divide-by-zero if all temps are equal

  // Map temperatures to canvas coordinates
  const points = dataPoints.map((p, index) => {
    const x = paddingLeft + (index / (dataPoints.length - 1)) * chartWidth;
    // Y points downwards in canvas, so subtract from height
    const ratio = (p.temp - minTemp) / tempRange;
    // Compress chart slightly vertically to keep within boundaries
    const y = paddingTop + chartHeight - (ratio * (chartHeight * 0.7) + chartHeight * 0.15);
    return { x, y, label: `${Math.round(p.temp)}°`, time: p.time };
  });

  // Clear Canvas
  ctx.clearRect(0, 0, width, height);

  // --- Step 1: Draw Area under the Bezier Curve (Gradient Fill) ---
  ctx.beginPath();
  ctx.moveTo(points[0].x, points[0].y);

  // Calculate Bezier control points for smooth curves
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i];
    const p1 = points[i + 1];
    const cpX1 = p0.x + (p1.x - p0.x) / 2;
    const cpY1 = p0.y;
    const cpX2 = p0.x + (p1.x - p0.x) / 2;
    const cpY2 = p1.y;
    ctx.bezierCurveTo(cpX1, cpY1, cpX2, cpY2, p1.x, p1.y);
  }

  // Close the path along the bottom
  ctx.lineTo(points[points.length - 1].x, height - paddingBottom);
  ctx.lineTo(points[0].x, height - paddingBottom);
  ctx.closePath();

  // Create gradient fill
  const fillGradient = ctx.createLinearGradient(0, paddingTop, 0, height - paddingBottom);
  // Add transparency to the accent color
  fillGradient.addColorStop(0, hexToRgba(accentColor, 0.35));
  fillGradient.addColorStop(1, hexToRgba(accentColor, 0.0));
  ctx.fillStyle = fillGradient;
  ctx.fill();

  // --- Step 2: Draw the Bezier Curve Line ---
  ctx.beginPath();
  ctx.moveTo(points[0].x, points[0].y);

  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i];
    const p1 = points[i + 1];
    const cpX1 = p0.x + (p1.x - p0.x) / 2;
    const cpY1 = p0.y;
    const cpX2 = p0.x + (p1.x - p0.x) / 2;
    const cpY2 = p1.y;
    ctx.bezierCurveTo(cpX1, cpY1, cpX2, cpY2, p1.x, p1.y);
  }

  ctx.strokeStyle = accentColor;
  ctx.lineWidth = 3;
  ctx.shadowColor = accentColor;
  ctx.shadowBlur = 6;
  ctx.stroke();

  // Reset shadow for drawing dots & text
  ctx.shadowBlur = 0;

  // --- Step 3: Draw Points, Temperature & Time Labels ---
  points.forEach((point) => {
    // 1. Draw glowing data point circle
    ctx.beginPath();
    ctx.arc(point.x, point.y, 4, 0, Math.PI * 2);
    ctx.fillStyle = textColor;
    ctx.strokeStyle = accentColor;
    ctx.lineWidth = 2;
    ctx.fill();
    ctx.stroke();

    // 2. Draw temperature label (above the point)
    ctx.fillStyle = textColor;
    ctx.font = `600 12px "Outfit", sans-serif`;
    ctx.textAlign = 'center';
    ctx.fillText(point.label, point.x, point.y - 12);

    // 3. Draw time label (below chart)
    ctx.fillStyle = hexToRgba(textColor, 0.6);
    ctx.font = `500 11px "Plus Jakarta Sans", sans-serif`;
    ctx.textAlign = 'center';
    ctx.fillText(point.time, point.x, height - 6);
  });
}

/**
 * Helper to convert HEX to RGBA string for canvas gradients
 * Supports #3b82f6, #fff, rgb(), hsl() etc. defaults safely if parsing fails
 */
function hexToRgba(colorStr, alpha) {
  if (colorStr.startsWith('#')) {
    let hex = colorStr.slice(1);
    if (hex.length === 3) {
      hex = hex.split('').map(char => char + char).join('');
    }
    const r = parseInt(hex.slice(0, 2), 16);
    const g = parseInt(hex.slice(2, 4), 16);
    const b = parseInt(hex.slice(4, 6), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }
  
  if (colorStr.startsWith('rgb')) {
    // Already RGB(A), append or modify alpha
    return colorStr.replace('rgb(', 'rgba(').replace(')', `, ${alpha})`);
  }

  // Fallback for named colors or complex ones
  return colorStr;
}
