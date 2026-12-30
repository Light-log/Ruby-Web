import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";
import { sendToMailbox } from "../lib/mail.ts";

const mail = { subject: "Nuevo contacto — Ana", text: "Hola", html: "<p>Hola</p>" };
const me = { data: { mailboxes: [{ resourceId: "MB1", address: "soporte@devruby.org" }] } };

function fakeApi(sendStatus = 204) {
  const calls = [];
  const http = async (url, init) => {
    calls.push({ url, init });
    if (url.endsWith("/me")) return Response.json(me);
    return new Response(sendStatus === 204 ? null : "no", { status: sendStatus });
  };
  return { calls, http };
}

test("envía el aviso desde el buzón a sí mismo con el token", async () => {
  const { calls, http } = fakeApi();
  await sendToMailbox("tok", "soporte@devruby.org", mail, http);
  assert.equal(calls[1].url, "https://api.mail.hostinger.com/api/v1/mailboxes/MB1/send");
  assert.equal(calls[1].init.method, "POST");
  assert.equal(calls[1].init.headers.Authorization, "Bearer tok");
  const body = JSON.parse(calls[1].init.body);
  assert.deepEqual(body.to, ["soporte@devruby.org"]);
  assert.equal(body.subject, mail.subject);
});

test("falla, en vez de dar el contacto por enviado, si la API lo rechaza o el buzón no es suyo", async () => {
  await assert.rejects(sendToMailbox("tok", "soporte@devruby.org", mail, fakeApi(403).http), /403/);
  await assert.rejects(sendToMailbox("tok", "otro@devruby.org", mail, fakeApi().http), /no tiene acceso/);
});

test("el aviso trae un enlace para responder a quien escribió (la API no admite Reply-To)", () => {
  assert.match(fs.readFileSync("app/api/contact/route.ts", "utf8"), /href="mailto:\$\{encodeURIComponent\(email\)\}/);
});
