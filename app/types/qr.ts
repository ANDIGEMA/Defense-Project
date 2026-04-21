export interface QRCode {
  id: number;
  user: number;
  qr_code_image: string;
  created_at: string;
}

export interface QRScanPayload {
  qr_data: string;
  scanner_id: number;
}