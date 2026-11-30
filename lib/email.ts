import nodemailer from "nodemailer";

export interface ContactInquiryPayload {
  nama: string;
  email: string;
  kebutuhan: string;
  ukuran: {
    panjang: string;
    lebar: string;
    tinggi: string;
  };
  kategori: string[];
  lokasi?: string;
  area?: "Indoor" | "Outdoor" | string;
  waktu?: string;
  tanggal?: string;
  catatan?: string;
}

// Credentials matching Kaluna Technology Google SMTP configuration
const emailUser = process.env.EMAIL_USER || "kalunatechnology@gmail.com";
const emailPass = (process.env.EMAIL_PASS || "zjdbqllnzyzwiehh").replace(/\s+/g, "");
const emailReceiver = process.env.EMAIL_RECEIVER || "corporate@craftivation.com";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: emailUser,
    pass: emailPass,
  },
});

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function getJakartaDate(): string {
  return new Date().toLocaleString("id-ID", {
    dateStyle: "full",
    timeStyle: "short",
    timeZone: "Asia/Jakarta",
  });
}

export async function sendContactInquiryEmail(payload: ContactInquiryPayload) {
  const {
    nama,
    email,
    kebutuhan,
    ukuran,
    kategori,
    lokasi,
    area,
    waktu,
    tanggal,
    catatan,
  } = payload;

  const dateStr = getJakartaDate();
  const safeNama = escapeHtml(nama);
  const safeEmail = escapeHtml(email);
  const safeKebutuhan = escapeHtml(kebutuhan);
  const safePanjang = escapeHtml(ukuran.panjang || "-");
  const safeLebar = escapeHtml(ukuran.lebar || "-");
  const safeTinggi = escapeHtml(ukuran.tinggi || "-");
  const ukuranLabel = `P ${safePanjang} cm &times; L ${safeLebar} cm &times; T ${safeTinggi} cm`;
  const safeLokasi = escapeHtml(lokasi?.trim() || "-");
  const safeArea = escapeHtml(area?.trim() || "-");
  const safeWaktu = escapeHtml(waktu?.trim() || "-");
  const safeTanggal = escapeHtml(tanggal?.trim() || "-");
  const safeCatatan = escapeHtml(catatan?.trim() || "Tidak ada catatan tambahan.");

  const kategoriBadges =
    kategori.length > 0
      ? kategori
          .map(
            (item) =>
              `<span style="display: inline-block; background-color: rgba(75,0,43,0.08); color: #4B002B; padding: 4px 10px; border-radius: 6px; font-size: 12px; font-weight: 600; border: 1px solid rgba(75,0,43,0.2); margin: 2px 4px 2px 0;">${escapeHtml(item)}</span>`
          )
          .join("")
      : "-";

  const html = `
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>New Project Inquiry - Craftivation</title>
</head>
<body style="margin: 0; padding: 0; background-color: #F4F1F3; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #1E1E1E;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color: #F4F1F3; padding: 36px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="max-width: 620px; width: 100%; background-color: #FFFFFF; border-radius: 16px; overflow: hidden; box-shadow: 0 16px 36px rgba(42, 0, 23, 0.10); border: 1px solid #E8DFE4;">
          
          <!-- Top Burgundy Accent Line -->
          <tr>
            <td style="height: 5px; background: linear-gradient(90deg, #4B002B 0%, #8A1C54 50%, #4B002B 100%);"></td>
          </tr>

          <!-- Header Banner -->
          <tr>
            <td style="background-color: #4B002B; padding: 28px 28px; text-align: center;">
              <span style="display: inline-block; font-size: 22px; font-weight: 800; color: #FFFFFF; letter-spacing: 0.14em; text-transform: uppercase;">
                CRAFTIVATION
              </span>
              <p style="margin: 6px 0 0 0; font-size: 11px; color: #E9D1AB; text-transform: uppercase; letter-spacing: 0.16em; font-weight: 700;">
                New Contact Pop-Up Inquiry
              </p>
            </td>
          </tr>

          <!-- Content Body -->
          <tr>
            <td style="padding: 30px 28px;">
              <h1 style="margin: 0 0 8px 0; font-size: 20px; font-weight: 700; color: #181818;">
                Permintaan Proyek Baru Diterima
              </h1>
              <p style="margin: 0 0 22px 0; font-size: 13.5px; color: #555555; line-height: 1.55;">
                Calon klien telah mengirimkan detail kebutuhan melalui Pop-Up Form Contact Us di website Craftivation:
              </p>

              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color: #FAF8F9; border-radius: 12px; border: 1px solid #EAE2E6; margin-bottom: 22px; overflow: hidden;">
                <tr>
                  <td style="padding: 13px 16px; border-bottom: 1px solid #EAE2E6; width: 34%; font-size: 12.5px; font-weight: 600; color: #6B5B64;">Nama</td>
                  <td style="padding: 13px 16px; border-bottom: 1px solid #EAE2E6; font-size: 14px; font-weight: 700; color: #181818;">${safeNama}</td>
                </tr>
                <tr>
                  <td style="padding: 13px 16px; border-bottom: 1px solid #EAE2E6; font-size: 12.5px; font-weight: 600; color: #6B5B64;">Email</td>
                  <td style="padding: 13px 16px; border-bottom: 1px solid #EAE2E6; font-size: 13.5px;">
                    <a href="mailto:${safeEmail}" style="color: #4B002B; text-decoration: none; font-weight: 600;">${safeEmail}</a>
                  </td>
                </tr>
                <tr>
                  <td style="padding: 13px 16px; border-bottom: 1px solid #EAE2E6; font-size: 12.5px; font-weight: 600; color: #6B5B64;">Kebutuhan</td>
                  <td style="padding: 13px 16px; border-bottom: 1px solid #EAE2E6; font-size: 13.5px; font-weight: 700; color: #4B002B;">${safeKebutuhan}</td>
                </tr>
                <tr>
                  <td style="padding: 13px 16px; border-bottom: 1px solid #EAE2E6; font-size: 12.5px; font-weight: 600; color: #6B5B64;">Ukuran (P &times; L &times; T)</td>
                  <td style="padding: 13px 16px; border-bottom: 1px solid #EAE2E6; font-size: 13.5px; font-weight: 600; color: #181818;">${ukuranLabel}</td>
                </tr>
                <tr>
                  <td style="padding: 13px 16px; border-bottom: 1px solid #EAE2E6; font-size: 12.5px; font-weight: 600; color: #6B5B64; vertical-align: top;">Kategori</td>
                  <td style="padding: 13px 16px; border-bottom: 1px solid #EAE2E6;">${kategoriBadges}</td>
                </tr>
                <tr>
                  <td style="padding: 13px 16px; border-bottom: 1px solid #EAE2E6; font-size: 12.5px; font-weight: 600; color: #6B5B64;">Lokasi</td>
                  <td style="padding: 13px 16px; border-bottom: 1px solid #EAE2E6; font-size: 13.5px; color: #181818;">${safeLokasi}</td>
                </tr>
                <tr>
                  <td style="padding: 13px 16px; border-bottom: 1px solid #EAE2E6; font-size: 12.5px; font-weight: 600; color: #6B5B64;">Area</td>
                  <td style="padding: 13px 16px; border-bottom: 1px solid #EAE2E6; font-size: 13.5px; font-weight: 600; color: #181818;">${safeArea}</td>
                </tr>
                <tr>
                  <td style="padding: 13px 16px; border-bottom: 1px solid #EAE2E6; font-size: 12.5px; font-weight: 600; color: #6B5B64;">Waktu</td>
                  <td style="padding: 13px 16px; border-bottom: 1px solid #EAE2E6; font-size: 13.5px; color: #181818;">${safeWaktu}</td>
                </tr>
                <tr>
                  <td style="padding: 13px 16px; font-size: 12.5px; font-weight: 600; color: #6B5B64;">Tanggal</td>
                  <td style="padding: 13px 16px; font-size: 13.5px; color: #181818;">${safeTanggal}</td>
                </tr>
              </table>

              <div style="margin-bottom: 24px;">
                <div style="font-size: 12px; font-weight: 700; color: #6B5B64; margin-bottom: 8px; text-transform: uppercase; letter-spacing: 0.05em;">
                  Catatan Proyek:
                </div>
                <div style="background-color: #FAF8F9; border-left: 3px solid #4B002B; border-top: 1px solid #EAE2E6; border-right: 1px solid #EAE2E6; border-bottom: 1px solid #EAE2E6; border-radius: 0 10px 10px 0; padding: 14px 16px; font-size: 13.5px; line-height: 1.6; color: #2D2D2D; white-space: pre-wrap;">${safeCatatan}</div>
              </div>

              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
                <tr>
                  <td align="center">
                    <a href="mailto:${safeEmail}?subject=${encodeURIComponent(`Re: Inquiry ${kebutuhan} - Craftivation`)}" style="display: inline-block; background-color: #4B002B; color: #FFFFFF; text-decoration: none; padding: 12px 26px; border-radius: 8px; font-size: 13.5px; font-weight: 600;">
                      Balas via Email &rarr;
                    </a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Footer Section -->
          <tr>
            <td style="background-color: #FAF8F9; padding: 18px 28px; border-top: 1px solid #EAE2E6; text-align: center;">
              <p style="margin: 0 0 4px 0; font-size: 11.5px; color: #71717A;">
                Dikirim pada: ${dateStr} WIB
              </p>
              <p style="margin: 0; font-size: 11px; color: #8C8C94;">
                &copy; ${new Date().getFullYear()} Craftivation. All rights reserved.
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>
  `;

  const info = await transporter.sendMail({
    from: `"Craftivation Website" <${emailUser}>`,
    to: emailReceiver,
    replyTo: email,
    subject: `New Inquiry: ${kebutuhan} - ${nama}`,
    html,
  });

  console.log(`[Email] Craftivation inquiry sent to ${emailReceiver}:`, info.messageId);
  return { success: true, messageId: info.messageId };
}
