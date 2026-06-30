import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req) {
  try {
    const body = await req.json();
    const { to, subject, message, name } = body;

    // Validasi input dasar
    if (!to || !subject || !message) {
      return Response.json(
        { success: false, error: "Field 'to', 'subject', dan 'message' wajib diisi." },
        { status: 400 }
      );
    }

    // Validasi format email sederhana
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(to)) {
      return Response.json(
        { success: false, error: "Format email 'to' tidak valid." },
        { status: 400 }
      );
    }

    const data = await resend.emails.send({
      from: process.env.EMAIL_FROM || "onboarding@resend.dev",
      to,
      subject,
      html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.6;">
          ${name ? `<p>Halo, pesan dari: <strong>${name}</strong></p>` : ""}
          <p>${message}</p>
        </div>
      `,
    });

    if (data.error) {
      return Response.json(
        { success: false, error: data.error.message },
        { status: 500 }
      );
    }

    return Response.json({ success: true, id: data.data?.id });
  } catch (error) {
    return Response.json(
      { success: false, error: error.message || "Terjadi kesalahan server." },
      { status: 500 }
    );
  }
}

// Tolak method selain POST dengan pesan yang jelas
export async function GET() {
  return Response.json(
    { success: false, error: "Method tidak diizinkan. Gunakan POST." },
    { status: 405 }
  );
}
