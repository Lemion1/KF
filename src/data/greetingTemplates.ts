export interface GreetingTemplate {
  label: string;
  text: string;
}

export const greetingTemplatesByCategory: Record<string, GreetingTemplate[]> = {
  Wedding: [
    {
      label: 'Happy Wedding Umum',
      text: 'Happy Wedding [Nama Mempelai Wanita] & [Nama Mempelai Pria]. Semoga bahagia selalu.',
    },
    {
      label: 'Islami (Sakinah Mawaddah)',
      text: 'Selamat Menempuh Hidup Baru [Nama Mempelai]. Semoga menjadi keluarga Sakinah, Mawaddah, Warahmah.',
    },
    {
      label: 'Resmi / Rekan Kerja',
      text: 'Selamat Berbahagia atas Pernikahan [Nama Mempelai & Keluarga]. Langgeng hingga akhir hayat.',
    },
  ],
  'Grand Opening': [
    {
      label: 'Peresmian Toko / Kafe',
      text: 'Congratulations & Sukses Selalu atas Grand Opening [Nama Usaha]. Semoga makin jaya dan laris manis.',
    },
    {
      label: 'Pembukaan Cabang / Kantor',
      text: 'Selamat & Sukses atas Peresmian Kantor Cabang Baru [Nama Perusahaan / Instansi].',
    },
    {
      label: 'Klinik / Usaha Baru',
      text: 'Selamat atas Dibukanya [Nama Usaha]. Semoga membawa berkah dan kesuksesan berkelanjutan.',
    },
  ],
  'Duka Cita': [
    {
      label: 'Belasungkawa Muslim',
      text: 'Turut Berduka Cita yang Sedalam-dalamnya atas wafatnya [Nama Almarhum/ah]. Semoga husnul khatimah.',
    },
    {
      label: 'Belasungkawa Umum / Formal',
      text: 'Turut Berbelasungkawa atas berpulangnya [Nama Almarhum/ah]. Semoga keluarga diberi kekuatan dan ketabahan.',
    },
    {
      label: 'Atas Nama Instansi',
      text: 'Kami Turut Berduka Cita atas wafatnya [Nama Almarhum/ah & Gelar]. Semoga amal ibadah diterima di sisi-Nya.',
    },
  ],
  Wisuda: [
    {
      label: 'Kelulusan & Gelar',
      text: 'Happy Graduation [Nama & Gelar Lengkap]. Semoga ilmunya bermanfaat dan sukses berkarier.',
    },
    {
      label: 'Pelantikan / Sertijab',
      text: 'Selamat & Sukses atas Pelantikan [Nama & Jabatan Baru]. Semoga amanah dalam menjalankan tugas.',
    },
    {
      label: 'Kenaikan Pangkat / Promosi',
      text: 'Selamat atas Promosi Jabatan [Nama Lengkap]. Sukses selalu di amanah yang baru.',
    },
  ],
  Lainnya: [
    {
      label: 'Ulang Tahun / Anniversary',
      text: 'Selamat Ulang Tahun / Hari Jadi [Nama / Instansi]. Semoga sehat, berkah, dan sukses selalu.',
    },
    {
      label: 'Khitanan / Tasyakuran',
      text: 'Selamat atas Tasyakuran / Khitanan [Nama Anak]. Semoga menjadi anak saleh dan membanggakan orang tua.',
    },
    {
      label: 'Ucapan Selamat Umum',
      text: 'Selamat & Sukses Selalu untuk [Nama Penerima / Acara].',
    },
  ],
};

export interface LengthAnalysisResult {
  totalChars: number;
  status: 'empty' | 'ideal' | 'padat' | 'panjang';
  message: string;
  suggestedBoard?: 'Papan Gandeng 2' | 'Papan Gandeng 3';
}

export function analyzeGreetingLength(
  greetingText: string,
  senderName: string,
  boardType: string,
): LengthAnalysisResult {
  const combinedLength = greetingText.trim().length + senderName.trim().length;

  if (combinedLength === 0) {
    return {
      totalChars: 0,
      status: 'empty',
      message:
        'Tip: Papan Single ideal untuk maksimal ~75 karakter agar huruf tetap besar dan mudah dibaca.',
    };
  }

  if (combinedLength <= 75) {
    return {
      totalChars: combinedLength,
      status: 'ideal',
      message: `Total ${combinedLength} karakter. Ukuran huruf tampil lega dan jelas untuk ${boardType}.`,
    };
  }

  if (combinedLength <= 135) {
    if (boardType === 'Papan Single') {
      return {
        totalChars: combinedLength,
        status: 'padat',
        message: `Teks cukup padat (${combinedLength} karakter). Papan Gandeng 2 disarankan agar huruf dan nama pengirim tetap besar serta terbaca dari jalan.`,
        suggestedBoard: 'Papan Gandeng 2',
      };
    }

    return {
      totalChars: combinedLength,
      status: 'ideal',
      message: `Total ${combinedLength} karakter. Proporsional untuk bentangan ${boardType}.`,
    };
  }

  if (boardType === 'Papan Single' || boardType === 'Papan Gandeng 2') {
    return {
      totalChars: combinedLength,
      status: 'panjang',
      message: `Teks panjang (${combinedLength} karakter). Papan Gandeng 3 memberi ruang ekstra sehingga gelar, banyak nama pengirim, atau logo tetap rapi.`,
      suggestedBoard: 'Papan Gandeng 3',
    };
  }

  return {
    totalChars: combinedLength,
    status: 'ideal',
    message: `Total ${combinedLength} karakter. Cocok untuk papan lebar (${boardType}).`,
  };
}
