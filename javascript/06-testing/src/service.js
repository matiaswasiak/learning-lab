/** Servicio simple con dependencia inyectable para practicar mocks en `node:test`. */

export async function notifyUser(userId, message, notifier) {
  if (!userId || !message?.trim()) {
    throw new Error("userId y message son obligatorios.");
  }
  const receipt = await notifier({ userId, message: message.trim() });
  return { delivered: true, receipt };
}
