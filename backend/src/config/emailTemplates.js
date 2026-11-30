/**
 * Default HTML & Plaintext Email Templates for PANELVERSE
 * Supports safe interpolations: {{name}}, {{email}}, {{subject}}, {{message}}, {{date}}, {{siteUrl}}
 */

export const DEFAULT_TEMPLATES = {
  owner_notification: {
    type: 'owner_notification',
    subject: '⚡ New Transmission Alert: {{name}} — {{subject}}',
    htmlContent: `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>New Portfolio Inquiry</title>
</head>
<body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background-color: #F4F0E8; color: #171827; padding: 24px; margin: 0;">
  <div style="max-width: 600px; margin: 0 auto; background: #FFFFFF; border: 3px solid #171827; box-shadow: 6px 6px 0px #171827; border-radius: 8px; overflow: hidden;">
    <div style="background-color: #FFDA79; border-bottom: 3px solid #171827; padding: 18px 24px;">
      <span style="background: #171827; color: #FFDA79; font-size: 11px; font-weight: 800; padding: 4px 8px; border-radius: 4px; letter-spacing: 1px; text-transform: uppercase;">PANELVERSE INQUIRY</span>
      <h2 style="margin: 10px 0 0 0; color: #171827; font-size: 22px; font-weight: 900;">Direct Transmission Received!</h2>
    </div>
    <div style="padding: 24px;">
      <p style="font-size: 14px; margin-top: 0; color: #555;">A new transmission has landed in your console from the portfolio contact portal.</p>
      
      <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
        <tr>
          <td style="padding: 8px 0; font-size: 13px; font-weight: bold; width: 120px; color: #888; text-transform: uppercase;">Sender Name:</td>
          <td style="padding: 8px 0; font-size: 14px; font-weight: 700; color: #171827;">{{name}}</td>
        </tr>
        <tr>
          <td style="padding: 8px 0; font-size: 13px; font-weight: bold; color: #888; text-transform: uppercase;">Email:</td>
          <td style="padding: 8px 0; font-size: 14px; color: #171827;"><a href="mailto:{{email}}" style="color: #FF7185; font-weight: 600; text-decoration: none;">{{email}}</a></td>
        </tr>
        <tr>
          <td style="padding: 8px 0; font-size: 13px; font-weight: bold; color: #888; text-transform: uppercase;">Subject:</td>
          <td style="padding: 8px 0; font-size: 14px; color: #171827; font-weight: 600;">{{subject}}</td>
        </tr>
        <tr>
          <td style="padding: 8px 0; font-size: 13px; font-weight: bold; color: #888; text-transform: uppercase;">Dispatched:</td>
          <td style="padding: 8px 0; font-size: 13px; color: #555;">{{date}}</td>
        </tr>
      </table>

      <div style="background-color: #F8F9FA; border-left: 4px solid #FF7185; border: 2px solid #171827; border-left-width: 6px; padding: 16px; margin: 16px 0; border-radius: 4px;">
        <div style="font-size: 11px; font-weight: 800; color: #888; text-transform: uppercase; margin-bottom: 6px;">Message Content:</div>
        <div style="font-size: 14px; line-height: 1.6; color: #171827; white-space: pre-wrap;">{{message}}</div>
      </div>

      <div style="margin-top: 24px; text-align: center;">
        <a href="mailto:{{email}}?subject=Re: {{subject}}" style="display: inline-block; background-color: #FF7185; color: #FFFFFF; font-weight: 800; font-size: 14px; padding: 12px 28px; text-decoration: none; border: 2px solid #171827; box-shadow: 4px 4px 0px #171827; border-radius: 4px; text-transform: uppercase;">Reply to {{name}}</a>
      </div>
    </div>
    <div style="background: #171827; color: #A0A5B5; text-align: center; padding: 12px; font-size: 11px;">
      PANELVERSE Engine • Preeti Chikkali Portfolio Console
    </div>
  </div>
</body>
</html>`,
    textContent: `PANELVERSE - New Transmission Received

Sender: {{name}}
Email: {{email}}
Subject: {{subject}}
Date: {{date}}

Message:
{{message}}

To reply, email: {{email}}`,
  },

  visitor_confirmation: {
    type: 'visitor_confirmation',
    subject: '⚡ Transmission Acknowledged: Thank you, {{name}}',
    htmlContent: `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>Transmission Acknowledged</title>
</head>
<body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background-color: #F4F0E8; color: #171827; padding: 24px; margin: 0;">
  <div style="max-width: 600px; margin: 0 auto; background: #FFFFFF; border: 3px solid #171827; box-shadow: 6px 6px 0px #171827; border-radius: 8px; overflow: hidden;">
    <div style="background-color: #8D8BFF; border-bottom: 3px solid #171827; padding: 20px 24px; color: #FFFFFF;">
      <span style="background: #171827; color: #8D8BFF; font-size: 11px; font-weight: 800; padding: 4px 8px; border-radius: 4px; letter-spacing: 1px; text-transform: uppercase;">CONFIRMATION PACKET</span>
      <h2 style="margin: 10px 0 0 0; color: #FFFFFF; font-size: 22px; font-weight: 900;">Message Received!</h2>
    </div>
    <div style="padding: 24px;">
      <p style="font-size: 15px; font-weight: 700; margin-top: 0; color: #171827;">Hello {{name}},</p>
      
      <p style="font-size: 14px; line-height: 1.6; color: #333;">
        Thank you for reaching out through my developer portfolio, <strong>PANELVERSE</strong>. Your transmission has been successfully delivered to my direct console.
      </p>

      <p style="font-size: 14px; line-height: 1.6; color: #333;">
        I review all inbound inquiries thoroughly. During normal operational cycles, I typically review and respond promptly once I have inspected your project scope or technical query.
      </p>

      <div style="background-color: #F8F9FA; border: 2px solid #171827; border-radius: 6px; padding: 16px; margin: 20px 0;">
        <div style="font-size: 11px; font-weight: 800; color: #666; text-transform: uppercase; margin-bottom: 6px;">Transmission Summary</div>
        <div style="font-size: 13px; color: #171827;"><strong>Subject:</strong> {{subject}}</div>
        <div style="font-size: 13px; color: #666; margin-top: 4px;"><strong>Dispatched:</strong> {{date}}</div>
      </div>

      <p style="font-size: 14px; line-height: 1.6; color: #333;">
        In the meantime, feel free to inspect my open-source projects or review my publications.
      </p>

      <p style="font-size: 14px; font-weight: 700; color: #171827; margin-bottom: 0;">
        Best regards,<br>
        <span style="color: #FF7185;">Preeti Chikkali</span><br>
        <span style="font-size: 12px; font-weight: normal; color: #666;">Full-Stack Developer & Creative Technologist</span>
      </p>
    </div>
    <div style="background: #171827; color: #A0A5B5; text-align: center; padding: 12px; font-size: 11px;">
      PANELVERSE • Building Digital Experiences, One Line at a Time.
    </div>
  </div>
</body>
</html>`,
    textContent: `Hello {{name}},

Thank you for reaching out through my developer portfolio, PANELVERSE. Your transmission has been successfully received.

I review all inbound inquiries thoroughly and will respond promptly after reviewing your inquiry.

Summary of transmission:
Subject: {{subject}}
Dispatched: {{date}}

Best regards,
Preeti Chikkali
Full-Stack Developer & Creative Technologist`,
  },
};
