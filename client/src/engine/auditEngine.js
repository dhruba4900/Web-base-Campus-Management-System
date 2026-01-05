/**
 * In real systems this goes to DB
 * Here we simulate immutable storage
 */
export const AUDIT_STORE = [];

/**
 * Capture complete audit record
 */
export function recordAuditLog({
  actorId,
  username,
  role,
  action,
  target,
  oldValue,
  newValue,
}) {
  const log = {
    actor: {
      id: actorId,
      username,
      role,
    },

    action: {
      type: action,
      target,
      oldValue,
      newValue,
    },

    device: {
      userAgent: navigator.userAgent,
      platform: navigator.platform,
      language: navigator.language,
    },

    network: {
      timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    },

    timestamp: {
      utc: new Date().toISOString(),
      local: new Date().toLocaleString(),
    },
  };

  AUDIT_STORE.push(Object.freeze(log));
}
