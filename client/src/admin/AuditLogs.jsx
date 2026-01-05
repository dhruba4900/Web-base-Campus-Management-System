import { AUDIT_STORE } from "../engine/auditEngine";

export default function AuditLogs() {
  return (
    <div className="soft-card p-6">
      <h2 className="text-lg font-semibold mb-4">
        Audit Trail
      </h2>

      <div className="space-y-4 text-sm">
        {AUDIT_STORE.map((log, index) => (
          <div key={index} className="border-b pb-2">
            <strong>{log.actor.username}</strong>{" "}
            ({log.actor.role})<br />

            Action: {log.action.type}<br />
            Field: {log.action.target}<br />
            Change: {log.action.oldValue} →{" "}
            {log.action.newValue}<br />

            <span className="text-gray-500">
              {log.timestamp.local}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
