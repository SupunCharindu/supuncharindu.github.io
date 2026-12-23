// The letter p, stored as a centre line and a pen width at each point.
// Bending the centre line lets the curl open and close like a ribbon.
const LINE = [[1025.1, 30.1], [1045.5, 29.4], [1065.8, 31.4], [1085.6, 35.8], [1104.7, 42.8], [1122.8, 52.1], [1139.4, 63.5], [1154.5, 76.8], [1167.9, 91.7], [1179.4, 108.0], [1188.8, 125.5], [1196.1, 143.9], [1201.3, 163.0], [1204.5, 182.5], [1205.3, 202.1], [1204.0, 221.8], [1200.5, 241.2], [1194.7, 260.1], [1186.9, 278.4], [1177.0, 295.6], [1165.1, 311.6], [1151.4, 326.2], [1135.9, 339.1], [1118.9, 350.1], [1100.6, 358.8], [1081.4, 365.3], [1061.4, 369.3], [1040.9, 370.6], [1020.3, 367.8], [1000.9, 360.2], [984.0, 348.3], [970.4, 333.1], [960.4, 315.6], [954.4, 296.6], [952.6, 276.9], [954.7, 257.4], [960.8, 238.8], [971.4, 222.3], [986.9, 209.7], [1006.1, 202.9], [1026.6, 203.5], [1045.8, 210.9], [1060.9, 224.5]]
const WIDTH = [31.9, 33.2, 34.4, 35.6, 36.5, 37.2, 37.8, 38.2, 38.7, 39.1, 39.4, 39.8, 39.8, 39.9, 39.8, 39.7, 39.4, 39.1, 38.5, 37.7, 36.4, 35.1, 33.6, 32.0, 30.5, 29.1, 27.8, 26.6, 26.1, 25.7, 25.5, 25.2, 24.9, 24.5, 24.1, 23.6, 23.2, 23.1, 23.9, 25.8, 29.2, 33.6, 31.0]
// The stem and the top of the bowl never move
const STILL = 'M913.4 134.4 918.6 125.4 924.2 117.0 930.4 109.1 938.8 99.9 946.0 93.3 953.8 87.0 963.7 80.4 972.3 75.7 981.1 71.6 987.6 69.1 994.4 66.9 1003.4 64.7 1010.6 63.3 1019.8 62.2 1029.0 61.8 1038.3 62.0 1045.5 62.7 1054.5 64.0 1062.0 65.8 1062.0 -3.4 1049.0 -3.9 1031.6 -3.0 1015.3 -0.7 1001.2 2.5 985.6 7.4 969.6 14.0 955.2 21.5 940.6 30.7 927.6 40.5 914.9 51.9 914.3 52.1 913.7 51.8 913.4 51.1 913.4 -18.2 837.4 12.2 837.4 501.2 913.4 470.8Z'
export const P_BOX = '837.4 -18.2 407.9 519.4'

// Each step of the line as a length and a direction
const STEPS = LINE.slice(1).map(([x, y], i) => ({
  length: Math.hypot(x - LINE[i][0], y - LINE[i][1]),
  angle: Math.atan2(y - LINE[i][1], x - LINE[i][0]),
}))
const turn = (a, b) => Math.atan2(Math.sin(a - b), Math.cos(a - b))
const smooth = (points) =>
  points.slice(1).map((p, i) => {
    const q = points[i]
    return `Q${q[0].toFixed(1)} ${q[1].toFixed(1)} ${((p[0] + q[0]) / 2).toFixed(1)} ${((p[1] + q[1]) / 2).toFixed(1)}`
  }).join('')

// open: 0 is the finished letter, 1 is almost straight
export function curlPath(open) {
  let [x, y] = LINE[0]
  let angle = STEPS[0].angle
  const left = []
  const right = []
  STEPS.forEach((step, i) => {
    if (i > 0) {
      const share = Math.min(1, Math.max(0, (i - 3) / 16))
      angle += turn(step.angle, STEPS[i - 1].angle) * (1 - open * share)
    }
    const nx = -Math.sin(angle) * WIDTH[i]
    const ny = Math.cos(angle) * WIDTH[i]
    left.push([x + nx, y + ny])
    right.push([x - nx, y - ny])
    x += Math.cos(angle) * step.length
    y += Math.sin(angle) * step.length
  })
  // the round end of the pen
  const r = WIDTH[WIDTH.length - 2]
  for (let a = 80; a >= -80; a -= 20) {
    const t = angle + (a * Math.PI) / 180
    left.push([x + Math.cos(t) * r, y + Math.sin(t) * r])
  }
  const edge = [...left, ...right.reverse()]
  return `${STILL}M${edge[0][0].toFixed(1)} ${edge[0][1].toFixed(1)}${smooth(edge)}Z`
}
