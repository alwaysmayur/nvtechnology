import { jsPDF } from "jspdf";

export type CertificateData = {
  name: string;
  designation: string;
  durationLabel: string;
  startDate: string;
  endDate: string;
};

export type OfferLetterData = {
  mode: "offer" | "lor";
  generateDate: string;
  name: string;
  phone: string;
  email: string;
  designation: string;
  durationLabel: string;
  startDate: string;
  endDate: string;
  technologies: string;
};

export type InvoiceData = {
  invoiceNo: string;
  invoiceDate: string;
  paymentMode: string;
  studentName: string;
  designation: string;
  durationLabel: string;
  collegeName: string;
  phone: string;
  email: string;
  amount: number;
};

async function loadImageDataUrl(src: string): Promise<string | null> {
  try {
    const res = await fetch(src);
    if (!res.ok) return null;
    const blob = await res.blob();
    return await new Promise((resolve) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(typeof reader.result === "string" ? reader.result : null);
      reader.onerror = () => resolve(null);
      reader.readAsDataURL(blob);
    });
  } catch {
    return null;
  }
}

export function numberToIndianWords(num: number): string {
  const n = Math.floor(Math.max(0, num));
  if (n === 0) return "Zero rupees";

  const ones = [
    "", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine",
    "Ten", "Eleven", "Twelve", "Thirteen", "Fourteen", "Fifteen", "Sixteen",
    "Seventeen", "Eighteen", "Nineteen",
  ];
  const tens = ["", "", "Twenty", "Thirty", "Forty", "Fifty", "Sixty", "Seventy", "Eighty", "Ninety"];

  const twoDigits = (x: number): string => {
    if (x < 20) return ones[x];
    return `${tens[Math.floor(x / 10)]}${x % 10 ? " " + ones[x % 10].toLowerCase() : ""}`;
  };

  const threeDigits = (x: number): string => {
    const h = Math.floor(x / 100);
    const rem = x % 100;
    if (!h) return twoDigits(rem);
    return `${ones[h]} hundred${rem ? " " + twoDigits(rem).toLowerCase() : ""}`;
  };

  const parts: string[] = [];
  const crore = Math.floor(n / 10000000);
  const lakh = Math.floor((n % 10000000) / 100000);
  const thousand = Math.floor((n % 100000) / 1000);
  const rest = n % 1000;

  if (crore) parts.push(`${twoDigits(crore)} crore`);
  if (lakh) parts.push(`${twoDigits(lakh)} lakh`);
  if (thousand) parts.push(`${twoDigits(thousand)} thousand`);
  if (rest) parts.push(threeDigits(rest));

  const joined = parts.join(" ").trim();
  return `${joined.charAt(0).toUpperCase()}${joined.slice(1).toLowerCase()} rupees`;
}

function sanitizeFileName(value: string): string {
  return value.replace(/[<>:"/\\|?*]+/g, "").trim() || "document";
}

async function drawLetterhead(doc: jsPDF) {
  const logo = await loadImageDataUrl("/docs/assets/nv-logo.jpeg");

  doc.setFont("helvetica", "normal");
  doc.setFontSize(9.5);
  doc.setTextColor(75, 85, 99);
  doc.text("Web: www.nvtechnology.in", 22, 20);
  doc.text("Email: harsh.nvtechnolabs@gmail.com", 22, 25);

  if (logo) {
    doc.addImage(logo, "JPEG", 136, 12, 52, 16);
  }

  doc.setDrawColor(56, 189, 248);
  doc.setLineWidth(0.5);
  doc.line(22, 31, 188, 31);
}

async function drawSignaturesFooter(doc: jsPDF) {
  const sigHarsh = await loadImageDataUrl("/docs/assets/sig-harsh.png");
  const sigMayur = await loadImageDataUrl("/docs/assets/sig-mayur.png");

  const textY = 246;
  if (sigHarsh) {
    // 460x114 (~4.03:1)
    doc.addImage(sigHarsh, "PNG", 22, textY - 13, 36, 8.9);
  }
  if (sigMayur) {
    // 440x238 (~1.85:1)
    doc.addImage(sigMayur, "PNG", 70, textY - 20, 32, 17.3);
  }

  doc.setFont("helvetica", "bold");
  doc.setFontSize(10.5);
  doc.setTextColor(17, 24, 39);
  doc.text("Harsh Pathak", 22, textY);
  doc.text("Mayur Parmar", 70, textY);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.setTextColor(31, 41, 55);
  doc.text("Co-Founder & CEO", 22, textY + 5);
  doc.text("NV Technolabs LLP", 22, textY + 10);

  doc.text("Co-Founder & CTO", 70, textY + 5);
  doc.text("NV Technolabs LLP", 70, textY + 10);

  doc.text("21/Ghanshyamnagar,", 188, textY, { align: "right" });
  doc.text("Ranip Ahmedabad, 382480", 188, textY + 5, { align: "right" });
  doc.text("+91 9537412245", 188, textY + 10, { align: "right" });
}

function writeWrappedParagraph(
  doc: jsPDF,
  text: string,
  x: number,
  startY: number,
  maxWidth: number,
  lineHeight = 5.8
): number {
  const lines = doc.splitTextToSize(text, maxWidth) as string[];
  doc.text(lines, x, startY);
  return startY + lines.length * lineHeight;
}

export async function downloadCertificatePdf(data: CertificateData) {
  const doc = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });
  await drawLetterhead(doc);

  doc.setFont("helvetica", "bold");
  doc.setFontSize(22);
  doc.setTextColor(17, 24, 39);
  doc.text("Internship Certificate", 105, 58, { align: "center" });

  doc.setFontSize(11.5);
  doc.text("To Whom It May Concern", 105, 80, { align: "center" });

  const fullName = data.name.trim() || "Intern Name";
  const firstName = fullName.split(/\s+/)[0] || fullName;
  const designation = data.designation.trim() || "Software Developer";
  const durationLabel = data.durationLabel.trim() || "three-month";
  const startDate = data.startDate.trim() || "Start Date";
  const endDate = data.endDate.trim() || "End Date";

  doc.setFont("helvetica", "normal");
  doc.setFontSize(10.8);
  doc.setTextColor(31, 41, 55);

  let y = 98;
  y = writeWrappedParagraph(
    doc,
    `This is to certify that ${fullName} has successfully completed a ${durationLabel} remote internship as a ${designation} at NV Technolabs LLP, from ${startDate} to ${endDate}.`,
    22,
    y,
    166
  );

  y += 6;
  y = writeWrappedParagraph(
    doc,
    `During this period, ${firstName} underwent online training, collaborated with the team through our designated communication channels, and worked on live projects under the guidance of a reporting mentor. ${firstName}'s progress and deliverables were appraised regularly.`,
    22,
    y,
    166
  );

  y += 6;
  y = writeWrappedParagraph(
    doc,
    `${firstName} performed well, showed dedication and a strong willingness to learn, and complied with the company's remote-work policies, data security standards and code of conduct throughout the internship.`,
    22,
    y,
    166
  );

  y += 6;
  y = writeWrappedParagraph(
    doc,
    `We thank ${firstName} for the contributions made to the team and wish ${firstName} every success in future endeavors.`,
    22,
    y,
    166
  );

  y += 8;
  doc.text("Yours sincerely,", 22, y);

  await drawSignaturesFooter(doc);

  doc.save(`Internship Certificate - ${sanitizeFileName(fullName)}.pdf`);
}

export async function downloadOfferLetterPdf(data: OfferLetterData) {
  const doc = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });
  await drawLetterhead(doc);

  const fullName = data.name.trim() || "Priyal Kalariya";
  const firstName = fullName.split(/\s+/)[0] || fullName;
  const phone = data.phone.trim() || "9313250958";
  const email = data.email.trim() || "priyalkalriya16@gmail.com";
  const designation = data.designation.trim() || "Python with AI & ML Intern";
  const genDate = data.generateDate.trim() || "Tuesday, 28th December 2026";
  const durationLabel = data.durationLabel.trim() || "three-month";
  const startDate = data.startDate.trim() || "Monday, 4th Jan 2027";
  const endDate = data.endDate.trim() || "End Date";
  const technologies = data.technologies.trim() || "React, Node.js, MongoDB";

  doc.setFont("helvetica", "bold");
  doc.setFontSize(20);
  doc.setTextColor(17, 24, 39);
  doc.text(
    data.mode === "offer" ? "Letter of Appointment" : "Letter Of Recommendation",
    105,
    46,
    { align: "center" }
  );

  doc.setFont("helvetica", "normal");
  doc.setFontSize(10.2);
  doc.setTextColor(31, 41, 55);

  if (data.mode === "offer") {
    let y = 60;
    doc.text(genDate, 22, y);

    y += 9;
    doc.text(`Phone: ${phone} (M)`, 22, y);
    y += 5.5;
    doc.text(`Email: ${email}`, 22, y);

    y += 10;
    doc.text(`Dear ${fullName},`, 22, y);

    y += 8;
    y = writeWrappedParagraph(
      doc,
      `Welcome to NV Technolabs LLP. This letter is to confirm an offer for an internship position as a ${designation} in our company beginning on ${startDate}. You will be working remotely from your location and reporting virtually to our Ahmedabad office.`,
      22,
      y,
      166,
      5.1
    );

    y += 4.5;
    y = writeWrappedParagraph(
      doc,
      `During this ${durationLabel} remote internship period, you will undergo online training, collaborate with your team via our designated communication channels, and work on live projects under the guidance of your reporting mentor. Your progress and deliverables will be appraised regularly.`,
      22,
      y,
      166,
      5.1
    );

    y += 4.5;
    y = writeWrappedParagraph(
      doc,
      `In addition to these terms, you will have to comply with the company's lawful remote-work policies, data security standards, confidentiality agreements, and code of conduct, as established from time to time, throughout your internship period. You will be expected to maintain regular availability during standard working hours and use your own personal computer and reliable internet connection for the duration of the engagement.`,
      22,
      y,
      166,
      5.1
    );

    y += 4.5;
    y = writeWrappedParagraph(
      doc,
      `Do not hesitate to call or email us with any questions about your remote internship here. In the meantime, we congratulate you on your selection and wish you a great learning experience with us. We look forward to you joining the team and the positive contributions we believe you will make at NV Technolabs LLP. We assure you of our support for your professional development and growth.`,
      22,
      y,
      166,
      5.1
    );

    y += 7;
    doc.text("Yours sincerely,", 22, y);
  } else {
    let y = 60;
    doc.text(`Date: ${genDate}`, 22, y);

    y += 7;
    doc.text(`Candidate: ${fullName} (${email})`, 22, y);

    y += 8;
    y = writeWrappedParagraph(
      doc,
      `This letter is to formally recommend ${fullName}, who successfully completed a ${durationLabel} internship at NV Technolabs LLP as a ${designation}, from ${startDate} to ${endDate}.`,
      22,
      y,
      166,
      5.1
    );

    y += 4;
    y = writeWrappedParagraph(
      doc,
      `During the internship, ${firstName} actively participated in various development activities and worked on live projects under the guidance of our technical team.`,
      22,
      y,
      166,
      5.1
    );

    y += 4;
    y = writeWrappedParagraph(
      doc,
      `Throughout the internship, ${firstName} demonstrated a strong willingness to learn, problem-solving abilities, technical understanding, and a professional approach towards assigned responsibilities.`,
      22,
      y,
      166,
      5.1
    );

    y += 4;
    y = writeWrappedParagraph(
      doc,
      `${firstName} gained practical experience in technologies such as ${technologies}, along with exposure to software development practices, teamwork, project collaboration, and real-world application development.`,
      22,
      y,
      166,
      5.1
    );

    y += 4;
    y = writeWrappedParagraph(
      doc,
      `We are pleased to recommend ${firstName} for future career opportunities and wish them continued success in all future endeavors.`,
      22,
      y,
      166,
      5.1
    );

    y += 6;
    doc.text("Best Regards,", 22, y);
    y += 5;
    doc.text("For NV Technolabs LLP", 22, y);
  }

  await drawSignaturesFooter(doc);

  const prefix = data.mode === "offer" ? "Letter of Appointment" : "Letter of Recommendation";
  doc.save(`${prefix} - ${sanitizeFileName(fullName)}.pdf`);
}

export async function downloadInvoicePdf(data: InvoiceData) {
  const doc = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });
  const logo = await loadImageDataUrl("/docs/assets/nv-logo.jpeg");

  if (logo) {
    doc.addImage(logo, "JPEG", 16, 12, 54, 17);
  }

  doc.setFont("helvetica", "bold");
  doc.setFontSize(9.5);
  doc.setTextColor(17, 24, 39);
  doc.text("LEARN  |  BUILD  |  GROW", 194, 18, { align: "right" });

  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.setTextColor(75, 85, 99);
  doc.text("LLPIN: ADE-5621", 194, 23.5, { align: "right" });

  // Certificate-matching blue divider
  doc.setDrawColor(56, 189, 248);
  doc.setLineWidth(0.7);
  doc.line(16, 33, 194, 33);

  // Title
  doc.setFont("helvetica", "bold");
  doc.setFontSize(17);
  doc.setTextColor(17, 24, 39);
  doc.text("FEE INVOICE / RECEIPT", 105, 44, { align: "center" });

  doc.setFontSize(10);
  doc.setTextColor(2, 132, 199);
  doc.text("NV TECHNOLABS LLP", 105, 50.5, { align: "center" });

  // Office & Tax box
  doc.setDrawColor(209, 213, 219);
  doc.setLineWidth(0.3);
  doc.rect(16, 56, 178, 22);

  doc.setFont("helvetica", "bold");
  doc.setFontSize(8);
  doc.setTextColor(2, 132, 199);
  doc.text("REGISTERED OFFICE", 20, 62);
  doc.text("TAX STATUS", 190, 62, { align: "right" });

  doc.setFont("helvetica", "bold");
  doc.setFontSize(9);
  doc.setTextColor(17, 24, 39);
  doc.text("21/Ghanshyamnagar, Ranip Ahmedabad, 382480", 20, 67.5);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.5);
  doc.setTextColor(75, 85, 99);
  doc.text("Email: harsh.nvtechnolabs@gmail.com   Phone: +91 9537412245", 20, 73);

  doc.setFontSize(9);
  doc.setTextColor(17, 24, 39);
  doc.text("Unregistered under GST", 190, 67.5, { align: "right" });
  doc.setFontSize(8.5);
  doc.setTextColor(75, 85, 99);
  doc.text("(No GST Charged / No GSTIN Applicable)", 190, 73, { align: "right" });

  // Invoice Information
  doc.setFont("helvetica", "bold");
  doc.setFontSize(9.5);
  doc.setTextColor(2, 132, 199);
  doc.text("INVOICE INFORMATION", 16, 88);

  doc.setDrawColor(209, 213, 219);
  doc.rect(16, 91, 178, 22);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.5);
  doc.setTextColor(75, 85, 99);
  doc.text("Invoice No.", 20, 97);
  doc.text("Invoice Date", 105, 97);

  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.setTextColor(17, 24, 39);
  doc.text(data.invoiceNo || "NVT/2026-27/001", 20, 103);
  doc.text(data.invoiceDate || "—", 105, 103);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.5);
  doc.setTextColor(75, 85, 99);
  doc.text(`Payment Mode: ${data.paymentMode || "Online"}`, 20, 109.5);

  // Billed to (Student)
  doc.setFont("helvetica", "bold");
  doc.setFontSize(9.5);
  doc.setTextColor(2, 132, 199);
  doc.text("BILLED TO (STUDENT)", 16, 123);

  const rows: [string, string][] = [
    ["Student Name", data.studentName || "—"],
    ["Designation / Program", data.designation || "Intern"],
    ["College / Department", data.collegeName || "—"],
    ["Phone", data.phone || "—"],
    ["Email", data.email || "—"],
  ];

  let rowY = 126;
  const rowH = 8;
  rows.forEach(([label, val]) => {
    doc.setDrawColor(209, 213, 219);
    doc.rect(16, rowY, 178, rowH);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8.8);
    doc.setTextColor(75, 85, 99);
    doc.text(label, 20, rowY + 5.5);
    doc.setTextColor(17, 24, 39);
    doc.text(val, 72, rowY + 5.5);
    rowY += rowH;
  });

  // Invoice Details
  const detailsTitleY = rowY + 10;
  doc.setFont("helvetica", "bold");
  doc.setFontSize(9.5);
  doc.setTextColor(2, 132, 199);
  doc.text("INVOICE DETAILS", 16, detailsTitleY);

  const tableY = detailsTitleY + 3;
  doc.setFillColor(17, 24, 39);
  doc.rect(16, tableY, 178, 9, "F");

  doc.setFont("helvetica", "bold");
  doc.setFontSize(8.5);
  doc.setTextColor(255, 255, 255);
  doc.text("SR.", 21, tableY + 6);
  doc.text("DESCRIPTION", 35, tableY + 6);
  doc.text("QTY", 128, tableY + 6, { align: "center" });
  doc.text("RATE (INR)", 155, tableY + 6, { align: "right" });
  doc.text("AMOUNT (INR)", 190, tableY + 6, { align: "right" });

  const itemY = tableY + 9;
  doc.setDrawColor(209, 213, 219);
  doc.rect(16, itemY, 178, 16);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.setTextColor(17, 24, 39);
  doc.text("1", 21, itemY + 7);

  doc.setFont("helvetica", "bold");
  doc.text(`Internship Program — ${data.designation || "Intern"}`, 35, itemY + 7);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.5);
  doc.setTextColor(75, 85, 99);
  doc.text(`[${data.durationLabel || "1 - Month"}]`, 35, itemY + 12);

  doc.setFontSize(9);
  doc.setTextColor(17, 24, 39);
  doc.text("1", 128, itemY + 7, { align: "center" });
  doc.text(String(data.amount), 155, itemY + 7, { align: "right" });
  doc.text(String(data.amount), 190, itemY + 7, { align: "right" });

  // Summary box
  const sumY = itemY + 24;
  doc.setDrawColor(209, 213, 219);
  doc.rect(108, sumY, 86, 24);
  doc.line(108, sumY + 8, 194, sumY + 8);
  doc.line(108, sumY + 16, 194, sumY + 16);

  doc.setFont("helvetica", "bold");
  doc.setFontSize(8.5);
  doc.setTextColor(17, 24, 39);
  doc.text("As applicable*", 190, sumY + 5.5, { align: "right" });

  doc.text("TOTAL PAYABLE / RECEIVED", 111, sumY + 13.5);
  doc.setTextColor(2, 132, 199);
  doc.text(`INR ${data.amount}`, 190, sumY + 13.5, { align: "right" });

  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.2);
  doc.setTextColor(75, 85, 99);
  doc.text(numberToIndianWords(data.amount), 111, sumY + 21);

  // Notes
  const notesY = sumY + 34;
  doc.setFont("helvetica", "bold");
  doc.setFontSize(9);
  doc.setTextColor(2, 132, 199);
  doc.text("NOTES", 16, notesY);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.5);
  doc.setTextColor(75, 85, 99);
  doc.text("1. Issue this receipt only after confirming that the stated payment has been received.", 16, notesY + 6);
  doc.text("2. College / department approval for remote or hybrid supervision remains the student's responsibility.", 16, notesY + 11.5);

  // Footer bar
  doc.setFillColor(17, 24, 39);
  doc.rect(16, 275, 178, 9, "F");
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.5);
  doc.setTextColor(255, 255, 255);
  doc.text(
    "www.nvtechnology.in  |  harsh.nvtechnolabs@gmail.com  |  +91 9537412245",
    105,
    281,
    { align: "center" }
  );

  doc.save(`Invoice - ${sanitizeFileName(data.invoiceNo || data.studentName)}.pdf`);
}
