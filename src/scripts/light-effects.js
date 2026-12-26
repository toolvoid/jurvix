// Browsers may omit these hints. Keep the normal animation budget in that case.
export const lightEffects = navigator.hardwareConcurrency <= 4 ||
  navigator.deviceMemory <= 4 ||
  navigator.connection?.saveData;
