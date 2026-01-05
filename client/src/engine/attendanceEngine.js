/**
 * Attendance Decision Engine
 * NO UI logic here
 */
export function calculateAttendanceStatus({
  classStartTime,
  joinTime,
  rules,
}) {
  const diffMinutes =
    (joinTime.getTime() - classStartTime.getTime()) / 60000;

  if (diffMinutes < 0) {
    return "INVALID";
  }

  if (diffMinutes > rules.autoAbsentAfterMinutes) {
    return "ABSENT";
  }

  if (diffMinutes > rules.lateAfterMinutes) {
    return "LATE";
  }

  return "PRESENT";
}

/**
 * Exam Eligibility Check
 */
export function isEligibleForExam(attendancePercent, rules) {
  if (!rules.blockExamBelowMin) return true;
  return attendancePercent >= rules.minAttendancePercent;
}
