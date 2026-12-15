const TARGET_EMAIL = 'formaunifyingindia@gmail.com';
const MAX_FILE_BYTES = 5 * 1024 * 1024; // 5 MB limit

function jsonResponse(statusCode, payload) {
  return {
    statusCode,
    headers: {
      'Content-Type': 'application/json',
      'X-Content-Type-Options': 'nosniff',
    },
    body: JSON.stringify(payload),
  };
}

export async function handler(event) {
  if (event.httpMethod !== 'POST') {
    return jsonResponse(405, { ok: false, error: 'Method not allowed.' });
  }

  let body;
  try {
    body = JSON.parse(event.body || '{}');
  } catch {
    return jsonResponse(400, { ok: false, error: 'Invalid JSON request payload.' });
  }

  // Honeypot spam protection
  if (body.website && String(body.website).trim() !== '') {
    return jsonResponse(200, { ok: true, message: 'Enquiry received.' });
  }

  const name = String(body.name || '').trim();
  const phone = String(body.phone || '').trim();
  const email = String(body.email || '').trim();
  const organisation = String(body.organisation || '').trim();
  const city = String(body.city || '').trim();
  const category = String(body.category || '').trim();
  const quantity = String(body.quantity || '').trim();
  const dateNeeded = String(body.dateNeeded || '').trim();
  const message = String(body.message || '').trim();
  const formType = String(body.formType || 'quote').trim();

  if (!name || name.length < 2) {
    return jsonResponse(400, { ok: false, error: 'Please provide your name.' });
  }
  if (!phone || phone.replace(/[^0-9+]/g, '').length < 7) {
    return jsonResponse(400, { ok: false, error: 'Please provide a valid phone number.' });
  }
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return jsonResponse(400, { ok: false, error: 'Please enter a valid email address.' });
  }

  // Validate optional attachment metadata / base64 size limit
  if (body.attachment) {
    const sizeBytes = Number(body.attachment.size || 0);
    if (sizeBytes > MAX_FILE_BYTES) {
      return jsonResponse(400, {
        ok: false,
        error: 'Logo attachment exceeds the 5 MB upload limit.',
      });
    }
  }

  const subject =
    formType === 'contact'
      ? `New Contact Enquiry from ${name} — Forma Unifying`
      : `New Uniform Quote Request (${category || 'General'}) from ${organisation || name}`;

  const summaryLines = [
    `Form Type: ${formType}`,
    `Organisation: ${organisation || 'Not specified'}`,
    `Contact Name: ${name}`,
    `Phone: ${phone}`,
    `Email: ${email || 'Not provided'}`,
    `City / Town: ${city || 'Not specified'}`,
    `Uniform Category: ${category || 'Not specified'}`,
    `Estimated Quantity: ${quantity || 'Not specified'}`,
    `Date Needed: ${dateNeeded || 'Flexible'}`,
    `Requirements: ${message || 'None'}`,
    body.attachment?.name ? `Logo Attachment: ${body.attachment.name} (${Math.round((body.attachment.size || 0) / 1024)} KB)` : '',
  ]
    .filter(Boolean)
    .join('\n');

  // If RESEND_API_KEY is configured in deployment environment, deliver via Resend API
  const resendKey = process.env.RESEND_API_KEY;
  if (resendKey) {
    try {
      const resendPayload = {
        from: process.env.RESEND_FROM_EMAIL || 'Forma Unifying Website <onboarding@resend.dev>',
        to: [TARGET_EMAIL],
        reply_to: email || undefined,
        subject,
        text: summaryLines,
      };
      if (body.attachment?.contentBase64 && body.attachment?.name) {
        resendPayload.attachments = [
          {
            filename: body.attachment.name,
            content: body.attachment.contentBase64,
          },
        ];
      }
      const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(resendPayload),
      });
      if (!res.ok) {
        const errText = await res.text();
        return jsonResponse(502, { ok: false, error: `Email delivery failed: ${errText}` });
      }
      return jsonResponse(200, {
        ok: true,
        deliveredVia: 'resend',
        message: 'Your enquiry has been sent to Forma Unifying.',
      });
    } catch (err) {
      return jsonResponse(502, { ok: false, error: 'Unable to reach email delivery service.' });
    }
  }

  // Fallback to FormSubmit server-side relay to formaunifyingindia@gmail.com if configured/reachable
  try {
    const fsRes = await fetch(`https://formsubmit.co/ajax/${TARGET_EMAIL}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        _subject: subject,
        name,
        phone,
        email: email || 'no-reply@formaunifying.in',
        organisation,
        city,
        category,
        quantity,
        dateNeeded,
        message,
      }),
    });
    if (fsRes.ok) {
      return jsonResponse(200, {
        ok: true,
        deliveredVia: 'formsubmit',
        message: 'Your enquiry has been forwarded to formaunifyingindia@gmail.com.',
      });
    }
  } catch {
    // Proceed to structured graceful response so client can offer instant WhatsApp/mailto handoff
  }

  return jsonResponse(202, {
    ok: true,
    deliveredVia: 'pending-smtp',
    message:
      'Enquiry validated. Please complete email relay configuration (RESEND_API_KEY) or use the direct WhatsApp / email handoff below.',
  });
}
