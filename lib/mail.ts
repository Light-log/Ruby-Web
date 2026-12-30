// Envío por la Mail API de Hostinger (https://docs.hostinger.com/emails/mail-api).
// El token no depende de la contraseña del buzón: cambiarla ya no deja el formulario sin enviar.
const API = "https://api.mail.hostinger.com/api/v1";

type Mail = { subject: string; text: string; html: string };

/** Envía desde el buzón `mailbox` a sí mismo. Lanza un error si la API no acepta el mensaje. */
export async function sendToMailbox(token: string, mailbox: string, mail: Mail, http: typeof fetch = fetch) {
  const call = async (path: string, init: RequestInit = {}) => {
    const res = await http(`${API}${path}`, {
      ...init,
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      signal: AbortSignal.timeout(15_000),
    });
    if (!res.ok) throw new Error(`Mail API ${res.status} en ${path}: ${(await res.text()).slice(0, 200)}`);
    return res;
  };

  const { data } = await (await call("/me")).json();
  const id = data.mailboxes.find((m: { address: string }) => m.address === mailbox)?.resourceId;
  if (!id) throw new Error(`El token de la Mail API no tiene acceso a ${mailbox}`);

  await call(`/mailboxes/${encodeURIComponent(id)}/send`, {
    method: "POST",
    body: JSON.stringify({ to: [mailbox], displayName: "Web DEVRUBY", ...mail }),
  });
}
