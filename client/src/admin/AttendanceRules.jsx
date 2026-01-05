import { useState } from "react";
import { hasPermission, PERMISSIONS } from "../engine/permissionEngine";
import { recordAuditLog } from "../engine/auditEngine";

export default function AttendanceRules() {
  const admin = {
    id: "admin_001",
    username: "academic.admin",
    role: "ACADEMIC_ADMIN",
  };

  const [rules, setRules] = useState({
    lateAfterMinutes: 10,
    autoAbsentAfterMinutes: 30,
    minAttendancePercent: 75,
    blockExamBelowMin: true,
  });

  function updateRule(key, value) {
    if (
      !hasPermission(
        admin.role,
        PERMISSIONS.UPDATE_ATTENDANCE_RULES
      )
    ) {
      alert("Permission denied");
      return;
    }

    const oldValue = rules[key];
    const updatedRules = { ...rules, [key]: value };

    setRules(updatedRules);

    recordAuditLog({
      actorId: admin.id,
      username: admin.username,
      role: admin.role,
      action: "UPDATE_ATTENDANCE_RULE",
      target: key,
      oldValue,
      newValue: value,
    });
  }

  return (
    <div className="soft-card p-6">
      <h2 className="text-lg font-semibold mb-4">
        Attendance Rule Engine
      </h2>

      {Object.keys(rules).map((key) => (
        <div key={key} className="mb-3">
          <label className="block text-sm">
            {key}
          </label>
          <input
            type="number"
            value={rules[key]}
            onChange={(e) =>
              updateRule(key, Number(e.target.value))
            }
            className="border p-2 w-full"
          />
        </div>
      ))}
    </div>
  );
}
