export type InvoiceLanguage =
  | "en"
  | "hi"
  | "de"
  | "fr"
  | "es"
  | "nl"
  | "pt"
  | "ar"
  | "ja";

export type InvoiceLabels = {
  code: InvoiceLanguage;
  name: string;
  nativeName: string;
  dir?: "ltr" | "rtl";
  invoiceTitle: string;
  taxInvoiceTitle: string;
  issue: string;
  due: string;
  from: string;
  billTo: string;
  supplyType: string;
  interstate: string;
  intrastate: string;
  description: string;
  hsn: string;
  qty: string;
  rate: string;
  taxPct: string;
  amount: string;
  subtotal: string;
  cgst: string;
  sgst: string;
  igst: string;
  total: string;
  notes: string;
  status: {
    draft: string;
    sent: string;
    paid: string;
  };
};

export const INVOICE_LANGUAGES: InvoiceLabels[] = [
  {
    code: "en",
    name: "English",
    nativeName: "English",
    dir: "ltr",
    invoiceTitle: "Invoice",
    taxInvoiceTitle: "Tax Invoice",
    issue: "Issue",
    due: "Due",
    from: "From",
    billTo: "Bill to",
    supplyType: "Supply type",
    interstate: "Interstate (IGST)",
    intrastate: "Intra-state (CGST + SGST)",
    description: "Description",
    hsn: "HSN",
    qty: "Qty",
    rate: "Rate",
    taxPct: "Tax %",
    amount: "Amount",
    subtotal: "Subtotal",
    cgst: "CGST",
    sgst: "SGST",
    igst: "IGST",
    total: "Total",
    notes: "Notes",
    status: {
      draft: "Draft",
      sent: "Sent",
      paid: "Paid",
    },
  },
  {
    code: "hi",
    name: "Hindi",
    nativeName: "हिन्दी",
    dir: "ltr",
    invoiceTitle: "बीजक",
    taxInvoiceTitle: "कर बीजक (Tax Invoice)",
    issue: "जारी तिथि",
    due: "देय तिथि",
    from: "प्रेषक",
    billTo: "प्राप्तकर्ता",
    supplyType: "आपूर्ति प्रकार",
    interstate: "अंतरराज्यीय (IGST)",
    intrastate: "अंतःराज्यीय (CGST + SGST)",
    description: "विवरण",
    hsn: "HSN",
    qty: "मात्रा",
    rate: "दर",
    taxPct: "कर %",
    amount: "राशि",
    subtotal: "उप-योग",
    cgst: "CGST",
    sgst: "SGST",
    igst: "IGST",
    total: "कुल योग",
    notes: "टिप्पणी",
    status: {
      draft: "ड्राफ्ट",
      sent: "भेजा गया",
      paid: "भुगतान पूर्ण",
    },
  },
  {
    code: "de",
    name: "German",
    nativeName: "Deutsch",
    dir: "ltr",
    invoiceTitle: "Rechnung",
    taxInvoiceTitle: "Steuerrechnung",
    issue: "Rechnungsdatum",
    due: "Fälligkeitsdatum",
    from: "Von",
    billTo: "Rechnung an",
    supplyType: "Leistungsart",
    interstate: "Überregional (IGST)",
    intrastate: "Innerstaatlich (CGST + SGST)",
    description: "Beschreibung",
    hsn: "HSN",
    qty: "Menge",
    rate: "Einzelpreis",
    taxPct: "Steuer %",
    amount: "Betrag",
    subtotal: "Zwischensumme",
    cgst: "CGST",
    sgst: "SGST",
    igst: "IGST",
    total: "Gesamtbetrag",
    notes: "Hinweise",
    status: {
      draft: "Entwurf",
      sent: "Gesendet",
      paid: "Bezahlt",
    },
  },
  {
    code: "fr",
    name: "French",
    nativeName: "Français",
    dir: "ltr",
    invoiceTitle: "Facture",
    taxInvoiceTitle: "Facture fiscale",
    issue: "Émission",
    due: "Échéance",
    from: "De",
    billTo: "Facturer à",
    supplyType: "Type de fourniture",
    interstate: "Inter-États (IGST)",
    intrastate: "Intra-État (CGST + SGST)",
    description: "Description",
    hsn: "HSN",
    qty: "Qté",
    rate: "Tarif",
    taxPct: "Taxe %",
    amount: "Montant",
    subtotal: "Sous-total",
    cgst: "CGST",
    sgst: "SGST",
    igst: "IGST",
    total: "Total",
    notes: "Notes",
    status: {
      draft: "Brouillon",
      sent: "Envoyée",
      paid: "Payée",
    },
  },
  {
    code: "es",
    name: "Spanish",
    nativeName: "Español",
    dir: "ltr",
    invoiceTitle: "Factura",
    taxInvoiceTitle: "Factura fiscal",
    issue: "Fecha de emisión",
    due: "Fecha de vencimiento",
    from: "De",
    billTo: "Facturar a",
    supplyType: "Tipo de suministro",
    interstate: "Interestatal (IGST)",
    intrastate: "Intraestatal (CGST + SGST)",
    description: "Descripción",
    hsn: "HSN",
    qty: "Cant.",
    rate: "Precio",
    taxPct: "Imp. %",
    amount: "Importe",
    subtotal: "Subtotal",
    cgst: "CGST",
    sgst: "SGST",
    igst: "IGST",
    total: "Total",
    notes: "Notas",
    status: {
      draft: "Borrador",
      sent: "Enviada",
      paid: "Pagada",
    },
  },
  {
    code: "nl",
    name: "Dutch",
    nativeName: "Nederlands",
    dir: "ltr",
    invoiceTitle: "Factuur",
    taxInvoiceTitle: "Belastingfactuur",
    issue: "Factuurdatum",
    due: "Vervaldatum",
    from: "Van",
    billTo: "Factureren aan",
    supplyType: "Type levering",
    interstate: "Interstate (IGST)",
    intrastate: "Binnen staat (CGST + SGST)",
    description: "Omschrijving",
    hsn: "HSN",
    qty: "Aantal",
    rate: "Tarief",
    taxPct: "Belasting %",
    amount: "Bedrag",
    subtotal: "Subtotaal",
    cgst: "CGST",
    sgst: "SGST",
    igst: "IGST",
    total: "Totaal",
    notes: "Opmerkingen",
    status: {
      draft: "Concept",
      sent: "Verzonden",
      paid: "Betaald",
    },
  },
  {
    code: "pt",
    name: "Portuguese",
    nativeName: "Português",
    dir: "ltr",
    invoiceTitle: "Fatura",
    taxInvoiceTitle: "Fatura Fiscal",
    issue: "Emissão",
    due: "Vencimento",
    from: "De",
    billTo: "Faturar para",
    supplyType: "Tipo de fornecimento",
    interstate: "Interestadual (IGST)",
    intrastate: "Intraestadual (CGST + SGST)",
    description: "Descrição",
    hsn: "HSN",
    qty: "Qtd.",
    rate: "Valor",
    taxPct: "Imposto %",
    amount: "Total",
    subtotal: "Subtotal",
    cgst: "CGST",
    sgst: "SGST",
    igst: "IGST",
    total: "Total",
    notes: "Observações",
    status: {
      draft: "Rascunho",
      sent: "Enviada",
      paid: "Paga",
    },
  },
  {
    code: "ar",
    name: "Arabic",
    nativeName: "العربية",
    dir: "rtl",
    invoiceTitle: "فاتورة",
    taxInvoiceTitle: "فاتورة ضريبية",
    issue: "تاريخ الإصدار",
    due: "تاريخ الاستحقاق",
    from: "من",
    billTo: "فاتورة إلى",
    supplyType: "نوع التوريد",
    interstate: "بين الولايات (IGST)",
    intrastate: "داخل الولاية (CGST + SGST)",
    description: "الوصف",
    hsn: "HSN",
    qty: "الكمية",
    rate: "السعر",
    taxPct: "الضريبة %",
    amount: "المبلغ",
    subtotal: "المجموع الفرعي",
    cgst: "CGST",
    sgst: "SGST",
    igst: "IGST",
    total: "الإجمالي",
    notes: "ملاحظات",
    status: {
      draft: "مسودة",
      sent: "مرسلة",
      paid: "مدفوعة",
    },
  },
  {
    code: "ja",
    name: "Japanese",
    nativeName: "日本語",
    dir: "ltr",
    invoiceTitle: "請求書",
    taxInvoiceTitle: "適格請求書",
    issue: "発行日",
    due: "支払期限",
    from: "発行元",
    billTo: "請求先",
    supplyType: "取引区分",
    interstate: "州間 (IGST)",
    intrastate: "州内 (CGST + SGST)",
    description: "品目・内容",
    hsn: "HSN",
    qty: "数量",
    rate: "単価",
    taxPct: "税率 %",
    amount: "金額",
    subtotal: "小計",
    cgst: "CGST",
    sgst: "SGST",
    igst: "IGST",
    total: "合計",
    notes: "備考",
    status: {
      draft: "下書き",
      sent: "送信済み",
      paid: "支払済み",
    },
  },
];

export const INVOICE_LANGUAGE_CODES = INVOICE_LANGUAGES.map(
  (l) => l.code
) as [InvoiceLanguage, ...InvoiceLanguage[]];

export function getInvoiceLabels(code?: string | null): InvoiceLabels {
  return (
    INVOICE_LANGUAGES.find((l) => l.code === code) ?? INVOICE_LANGUAGES[0]
  );
}
