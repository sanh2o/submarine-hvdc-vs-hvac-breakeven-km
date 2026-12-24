export function hvacCostM(km, acEndM = 45, acPerKm = 6.5) {
  return acEndM + km * acPerKm;
}
export function hvdcCostM(km, convPairM = 260, dcPerKm = 2.9) {
  return convPairM + km * dcPerKm;
}
export function breakevenKm(convPairM = 260, acEndM = 45, acPerKm = 6.5, dcPerKm = 2.9) {
  const slopeDiff = acPerKm - dcPerKm;
  return slopeDiff <= 0 ? Infinity : (convPairM - acEndM) / slopeDiff;
}
