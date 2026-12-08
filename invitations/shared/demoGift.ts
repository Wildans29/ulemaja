import type { WeddingGiftConfig } from "../types";

export const demoGift: WeddingGiftConfig = {
  enabled: true, demo: true, title: "Tanda Kasih",
  bankTransfer: { enabled: true, accounts: [
    { id: "satu", bankName: "Bank Contoh", accountNumber: "0000 DEMO 01", accountHolder: "Keluarga Demo", label: "Keluarga pertama" },
    { id: "dua", bankName: "Bank Ilustrasi", accountNumber: "0000 DEMO 02", accountHolder: "Pasangan Demo", label: "Keluarga kedua" },
  ] },
  physicalGift: { enabled: true, shippingAddress: {
    recipientName: "Keluarga Demo", address: "Jalan Ilustrasi No. 00, Kampung Contoh",
    district: "Kecamatan Contoh", city: "Kota Ilustrasi", province: "Provinsi Contoh", postalCode: "00000",
    phone: "000-DEMO-000", notes: "Alamat fiktif, jangan mengirim paket.",
  } },
};
