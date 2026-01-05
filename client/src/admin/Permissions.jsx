import { ROLES, ROLE_PERMISSION_MAP } from "../engine/permissionEngine";

export default function Permissions() {
  return (
    <div className="soft-card p-6">
      <h2 className="text-lg font-semibold mb-4">
        Role Permissions Matrix
      </h2>

      {Object.keys(ROLES).map((role) => (
        <div key={role} className="mb-4">
          <h3 className="font-medium">{role}</h3>
          <ul className="list-disc ml-6 text-sm">
            {ROLE_PERMISSION_MAP[role].map((perm) => (
              <li key={perm}>{perm}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
