/* Sends a project brief to the form service in NEXT_PUBLIC_FORM_ENDPOINT (a Formspree form URL).
   With no endpoint set, it copies the brief to the clipboard instead, as the original site did. */
const END = process.env.NEXT_PUBLIC_FORM_ENDPOINT;

export async function submitBrief(f, text) {
  const out = f.querySelector('[role=status]'), btn = f.querySelector('button.btn'), v = new FormData(f);
  if (!END) {
    try { await navigator.clipboard.writeText(text); out.textContent = 'Copied. Paste it into a message to ZANKAI to send it.'; }
    catch { out.textContent = 'Copying was blocked. Select your answers and copy them manually.'; }
    return;
  }
  btn.disabled = true; out.textContent = 'Sending…';
  try {
    const r = await fetch(END, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ name: v.get('n'), email: v.get('e'), message: text }),
    });
    if (!r.ok) throw new Error(String(r.status));
    out.textContent = `Sent. I'll reply to ${v.get('e')} soon.`;
    f.reset();
  } catch {
    out.textContent = 'Sending failed. Please try again in a moment.';
  } finally {
    btn.disabled = false;
  }
}
