

export const verificationCodeEmailTemplate = (code: string, name: string, link?: string) => (`
  <html>
    <body style="margin:0; padding:0; background-color:#f7f7f7;">
      <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#f7f7f7; padding: 30px 0;">
        <tr>
          <td align="center">
            <table width="600" cellpadding="0" cellspacing="0" border="0" style="background-color:#ffffff; border-radius:6px; overflow:hidden; font-family:Arial, sans-serif;">
              <!-- Header -->
              <tr>
                <td style="background-color:#7c204f; padding:20px; text-align:center; color:#ffffff; font-size:24px; font-weight:bold;">
                  Avon E-Commerce
                </td>
              </tr>

              <!-- Message Body -->
              <tr>
                <td style="padding:30px; color:#333333; font-size:16px; line-height:24px;">
                  <p style="margin:0 0 15px 0;">Hi, , <strong>${name}</strong></p>
                  <p style="margin:0 0 15px 0;">
                    You're almost there! Please use the verification code below to complete your action.
                  </p>
                  
                  <p style="text-align:center; margin:30px 0;">
                    <span style="display:inline-block; background-color:#f0f0f0; color:#7c204f; font-size:28px; font-weight:bold; padding:12px 24px; border-radius:6px; letter-spacing:4px;">
                      ${code}
                    </span>
                  </p>

                  <p style="margin:30px 0 0 0;">
                    This code will expire in 5 minutes. ${link && (`Follow this <a href="${link}" target="_blank">link</a> to continue your session.`)}
                  </p>
                  <p style="margin:30px 0 0 0;">
                    If you didn't request this, you can safely ignore this email.
                  </p>

                  <p style="margin:30px 0 0 0;">Thank you,<br />Avon E-Commerce Team</p>
                </td>
              </tr>

              <!-- Footer -->
              <tr>
                <td style="background-color:#f0f0f0; padding:20px; text-align:center; color:#888888; font-size:12px;">
                  © 2025 Avon E-Commerce. All rights reserved.
                </td>
              </tr>
            </table>
          </td>
        </tr>
      </table>
    </body>
  </html>
`);


export const passwordResetEmailTemplate = (link: string, name: string) => (`
  <html>
    <body style="margin:0; padding:0; background-color:#f7f7f7;">
      <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#f7f7f7; padding: 30px 0;">
        <tr>
          <td align="center">
            <table width="600" cellpadding="0" cellspacing="0" border="0" style="background-color:#ffffff; border-radius:6px; overflow:hidden; font-family:Arial, sans-serif;">
              <!-- Header -->
              <tr>
                <td style="background-color:#7c204f; padding:20px; text-align:center; color:#ffffff; font-size:24px; font-weight:bold;">
                  Avon E-Commerce
                </td>
              </tr>

              <!-- Message Body -->
              <tr>
                <td style="padding:30px; color:#333333; font-size:16px; line-height:24px;">
                  <p style="margin:0 0 15px 0;">Hi, <strong>${name}</strong></p>
                  <p style="margin:0 0 15px 0;">
                    We need to verify it's you, please click the reset password button below to reset your password.
                  </p>
                  
                  <p style="text-align:center; margin:30px 0;">
                    <a href="${link}" target="_blank" style="display:inline-block;background-color: #ad56cb;padding:12px 24px;font-size: 19px;font-weight:bold;color: white;text-decoration: none;border-radius: 9999px;cursor: pointer;">Reset Password</a>
                  </p>


                  <p style="margin:30px 0 0 0;">
                    This link will expire in 15 minutes. If you didn't request this, please contact as at <a href="mailto:${process.env.GOOGLE_EMAIL}">${process.env.GOOGLE_EMAIL}</a>.
                  </p>

                  <p style="margin:30px 0 0 0;">Thank you,<br />Avon E-Commerce Team</p>
                </td>
              </tr>

              <!-- Footer -->
              <tr>
                <td style="background-color:#f0f0f0; padding:20px; text-align:center; color:#888888; font-size:12px;">
                  © 2025 Avon E-Commerce. All rights reserved.
                </td>
              </tr>
            </table>
          </td>
        </tr>
      </table>
    </body>
  </html>
`);


export const passwordResetSuccessEmailTemplate = (name: string) => (`
  <html>
    <body style="margin:0; padding:0; background-color:#f7f7f7;">
      <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#f7f7f7; padding: 30px 0;">
        <tr>
          <td align="center">
            <table width="600" cellpadding="0" cellspacing="0" border="0" style="background-color:#ffffff; border-radius:6px; overflow:hidden; font-family:Arial, sans-serif;">
              <!-- Header -->
              <tr>
                <td style="background-color:#7c204f; padding:20px; text-align:center; color:#ffffff; font-size:24px; font-weight:bold;">
                  Avon E-Commerce
                </td>
              </tr>

              <!-- Message Body -->
              <tr>
                <td style="padding:30px; color:#333333; font-size:16px; line-height:24px;">
                  <p style="margin:0 0 15px 0;">Hi, <strong>${name}</strong></p>
                  <p style="margin:0 0 15px 0;">
                    You have successfuly changed your password!
                  </p>
                  <p style="margin:30px 0 0 0;">
                    If you didn't do this, please contact as at <a href="mailto:${process.env.GOOGLE_EMAIL}">${process.env.GOOGLE_EMAIL}</a>.
                  </p>

                  <p style="margin:30px 0 0 0;">Thank you,<br />Avon E-Commerce Team</p>
                </td>
              </tr>

              <!-- Footer -->
              <tr>
                <td style="background-color:#f0f0f0; padding:20px; text-align:center; color:#888888; font-size:12px;">
                  © 2025 Avon E-Commerce. All rights reserved.
                </td>
              </tr>
            </table>
          </td>
        </tr>
      </table>
    </body>
  </html>
`);

export function normalizePHNumber(value: string): string {

  let digits = value.replace(/[^0-9]/g, "").trim();

  if (digits.startsWith("0")) {
    digits = digits.substring(1);
  } else if (digits.startsWith("63")) {
    digits = digits.substring(2);
  }

  return digits;
}

export function numberOnly(value: string) {
  return value.replace(/[^0-9]/g, "").trim();
}