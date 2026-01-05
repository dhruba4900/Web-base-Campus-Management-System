import UserManagement from "./UserManagement";
import AttendanceRules from "./AttendanceRules";
import Permissions from "./Permissions";
import AuditLogs from "./AuditLogs";

export default function AdminPanel() {
  return (
    <div className="space-y-12">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-semibold">
          Admin Control Center
        </h1>
        <p className="text-gray-600 mt-1">
          Full system control, rules, permissions, and audit tracking
        </p>
      </div>

      {/* User Management (Add / Assign Role) */}
      <section>
        <UserManagement />
      </section>

      {/* Role-Permission Visibility */}
      <section>
        <Permissions />
      </section>

      {/* Attendance & Time Rule Engine */}
      <section>
        <AttendanceRules />
      </section>

      {/* Audit Logs */}
      <section>
        <AuditLogs />
      </section>
    </div>
  );
}

