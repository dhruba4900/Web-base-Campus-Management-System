/**
 * Determines if class is currently active
 */
export function isClassRunning(startTime, endTime) {
  const now = new Date();
  return now >= startTime && now <= endTime;
}

/**
 * Calculates automatic absence cutoff
 */
export function getAutoAbsentTime(startTime, rules) {
  return new Date(
    startTime.getTime() +
      rules.autoAbsentAfterMinutes * 60000
  );
}

/**
 * Late entry window
 */
export function isLateEntry(startTime, joinTime, rules) {
  const lateCutoff = new Date(
    startTime.getTime() +
      rules.lateAfterMinutes * 60000
  );
  return joinTime > lateCutoff;
}
