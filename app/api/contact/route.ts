import { NextRequest, NextResponse } from "next/server";
import { sendContactInquiryEmail } from "@/lib/email";

interface ContactRequestBody {
  nama?: unknown;
  email?: unknown;
  kebutuhan?: unknown;
  ukuran?: {
    panjang?: unknown;
    lebar?: unknown;
    tinggi?: unknown;
  };
  kategori?: unknown;
  lokasi?: unknown;
  area?: unknown;
  waktu?: unknown;
  tanggal?: unknown;
  catatan?: unknown;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json().catch(() => null)) as ContactRequestBody | null;

    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { error: "Data permintaan tidak valid." },
        { status: 400 }
      );
    }

    const nama = typeof body.nama === "string" ? body.nama.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const kebutuhan = typeof body.kebutuhan === "string" ? body.kebutuhan.trim() : "";

    const panjang =
      body.ukuran?.panjang !== undefined && body.ukuran?.panjang !== null
        ? String(body.ukuran.panjang).trim()
        : "";
    const lebar =
      body.ukuran?.lebar !== undefined && body.ukuran?.lebar !== null
        ? String(body.ukuran.lebar).trim()
        : "";
    const tinggi =
      body.ukuran?.tinggi !== undefined && body.ukuran?.tinggi !== null
        ? String(body.ukuran.tinggi).trim()
        : "";

    const kategori = Array.isArray(body.kategori)
      ? body.kategori
          .filter((item): item is string => typeof item === "string")
          .map((item) => item.trim())
          .filter(Boolean)
      : [];

    if (!nama || !email || !kebutuhan) {
      return NextResponse.json(
        { error: "Nama, Email, dan Kebutuhan wajib diisi." },
        { status: 400 }
      );
    }

    if (!EMAIL_REGEX.test(email)) {
      return NextResponse.json(
        { error: "Format email tidak valid." },
        { status: 400 }
      );
    }

    if (!panjang || !lebar || !tinggi) {
      return NextResponse.json(
        { error: "Ukuran (P, L, T) wajib diisi." },
        { status: 400 }
      );
    }

    if (kategori.length === 0) {
      return NextResponse.json(
        { error: "Pilih minimal satu kategori." },
        { status: 400 }
      );
    }

    const lokasi = typeof body.lokasi === "string" ? body.lokasi.trim() : "";
    const area =
      body.area === "Outdoor" || body.area === "Indoor" ? body.area : "Indoor";
    const waktu = typeof body.waktu === "string" ? body.waktu.trim() : "";
    const tanggal = typeof body.tanggal === "string" ? body.tanggal.trim() : "";
    const catatan = typeof body.catatan === "string" ? body.catatan.trim() : "";

    const result = await sendContactInquiryEmail({
      nama: nama.slice(0, 200),
      email: email.slice(0, 320),
      kebutuhan: kebutuhan.slice(0, 200),
      ukuran: {
        panjang: panjang.slice(0, 30),
        lebar: lebar.slice(0, 30),
        tinggi: tinggi.slice(0, 30),
      },
      kategori: kategori.slice(0, 20),
      lokasi: lokasi.slice(0, 300),
      area,
      waktu: waktu.slice(0, 50),
      tanggal: tanggal.slice(0, 50),
      catatan: catatan.slice(0, 5000),
    });

    return NextResponse.json(
      {
        success: true,
        messageId: result.messageId,
      },
      { status: 200 }
    );
  } catch (error: unknown) {
    const errMsg =
      error instanceof Error ? error.message : "Gagal mengirim inquiry.";
    console.error("[API /contact] Failed to process inquiry:", errMsg);
    return NextResponse.json(
      { error: "Terjadi kesalahan saat mengirim inquiry. Silakan coba lagi." },
      { status: 500 }
    );
  }
}
