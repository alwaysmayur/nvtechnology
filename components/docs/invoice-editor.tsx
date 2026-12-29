"use client";

import * as React from "react";
import { downloadInvoicePdf, numberToIndianWords, type InvoiceData } from "@/lib/doc-pdf";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { DocEditorShell } from "@/components/docs/doc-editor-shell";

const initialData: InvoiceData = {
  invoiceNo: "NVT/2026-27/001",
  invoiceDate: "21 / 12 / 2026",
  paymentMode: "Online",
  studentName: "Janki Patel",
  designation: "Web Development Intern",
  durationLabel: "1 - Month",
  collegeName: "Government Engineering College Palanpur",
  phone: "87808 14295",
  email: "janipatel146@gmail.com",
  amount: 1799,
};

export function InvoiceEditor() {
  const [data, setData] = React.useState<InvoiceData>(initialData);
  const [downloading, setDownloading] = React.useState(false);

  const update = (field: keyof InvoiceData) => (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = field === "amount" ? Number(e.target.value) || 0 : e.target.value;
    setData((prev) => ({ ...prev, [field]: value }));
  };

  const handleDownload = async () => {
    setDownloading(true);
    try {
      await downloadInvoicePdf(data);
    } finally {
      setDownloading(false);
    }
  };

  return (
    <DocEditorShell
      title="Fee Invoice / Receipt Generator"
      description="Edit invoice number, date, student name, intern designation, college name, phone, email, and fee amount."
      downloading={downloading}
      onDownloadPdf={handleDownload}
      form={
        <>
          <div className="grid grid-cols-2 gap-3">
            <div className="grid gap-1.5">
              <Label htmlFor="inv-no">Invoice Number</Label>
              <Input id="inv-no" value={data.invoiceNo} onChange={update("invoiceNo")} placeholder="NVT/2026-27/001" />
            </div>
            <div className="grid gap-1.5">
              <Label htmlFor="inv-date">Invoice Date</Label>
              <Input id="inv-date" value={data.invoiceDate} onChange={update("invoiceDate")} placeholder="21 / 12 / 2026" />
            </div>
          </div>

          <div className="grid gap-1.5">
            <Label htmlFor="inv-student">Student Name</Label>
            <Input id="inv-student" value={data.studentName} onChange={update("studentName")} placeholder="Janki Patel" />
          </div>

          <div className="grid gap-1.5">
            <Label htmlFor="inv-designation">Designation (Intern Role)</Label>
            <Input
              id="inv-designation"
              value={data.designation}
              onChange={update("designation")}
              placeholder="Web Development Intern"
            />
          </div>

          <div className="grid gap-1.5">
            <Label htmlFor="inv-college">College / Department Name</Label>
            <Input
              id="inv-college"
              value={data.collegeName}
              onChange={update("collegeName")}
              placeholder="Government Engineering College Palanpur"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="grid gap-1.5">
              <Label htmlFor="inv-phone">Phone No.</Label>
              <Input id="inv-phone" value={data.phone} onChange={update("phone")} placeholder="87808 14295" />
            </div>
            <div className="grid gap-1.5">
              <Label htmlFor="inv-mode">Payment Mode</Label>
              <Input id="inv-mode" value={data.paymentMode} onChange={update("paymentMode")} placeholder="Online" />
            </div>
          </div>

          <div className="grid gap-1.5">
            <Label htmlFor="inv-email">Email</Label>
            <Input
              id="inv-email"
              type="email"
              value={data.email}
              onChange={update("email")}
              placeholder="janipatel146@gmail.com"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="grid gap-1.5">
              <Label htmlFor="inv-duration">Duration Label</Label>
              <Input id="inv-duration" value={data.durationLabel} onChange={update("durationLabel")} placeholder="1 - Month" />
            </div>
            <div className="grid gap-1.5">
              <Label htmlFor="inv-amount">Amount (INR)</Label>
              <Input
                id="inv-amount"
                type="number"
                min={0}
                value={data.amount}
                onChange={update("amount")}
                placeholder="1799"
              />
            </div>
          </div>
        </>
      }
      preview={
        <div className="flex min-h-[1123px] flex-col justify-between px-12 py-10 font-sans text-[#1f2937]">
          <div>
            {/* Header */}
            <div className="flex items-center justify-between border-b-2 border-[#38bdf8] pb-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/docs/assets/nv-logo.jpeg" alt="NV Technolabs" className="h-12 w-auto object-contain" />
              <div className="text-right">
                <p className="text-xs font-bold tracking-wider text-[#111827]">LEARN &nbsp;|&nbsp; BUILD &nbsp;|&nbsp; GROW</p>
                <p className="mt-0.5 text-xs text-[#4b5563]">LLPIN: ADE-5621</p>
              </div>
            </div>

            {/* Title */}
            <div className="mt-6 text-center">
              <h2 className="text-2xl font-extrabold tracking-tight text-[#111827]">FEE INVOICE / RECEIPT</h2>
              <p className="mt-1 text-sm font-bold tracking-wide text-[#0284c7]">NV TECHNOLABS LLP</p>
            </div>

            {/* Office & Tax */}
            <div className="mt-5 flex items-start justify-between rounded-sm border border-[#d1d5db] px-4 py-3 text-xs">
              <div>
                <p className="font-bold tracking-wider text-[#0284c7] uppercase">Registered Office</p>
                <p className="mt-1 font-semibold text-[#111827]">21/Ghanshyamnagar, Ranip Ahmedabad, 382480</p>
                <p className="mt-0.5 text-[#4b5563]">Email: harsh.nvtechnolabs@gmail.com &nbsp; Phone: +91 9537412245</p>
              </div>
              <div className="text-right">
                <p className="font-bold tracking-wider text-[#0284c7] uppercase">Tax Status</p>
                <p className="mt-1 font-medium text-[#111827]">Unregistered under GST</p>
                <p className="mt-0.5 text-[#4b5563]">(No GST Charged / No GSTIN Applicable)</p>
              </div>
            </div>

            {/* Invoice Information */}
            <div className="mt-6">
              <p className="text-xs font-bold tracking-wider text-[#0284c7] uppercase">Invoice Information</p>
              <div className="mt-1.5 grid grid-cols-2 rounded-sm border border-[#d1d5db] px-4 py-3 text-xs">
                <div>
                  <p className="text-[#4b5563]">Invoice No.</p>
                  <p className="mt-0.5 text-sm font-bold text-[#111827]">{data.invoiceNo || "—"}</p>
                  <p className="mt-1.5 text-[#4b5563]">Payment Mode: {data.paymentMode || "Online"}</p>
                </div>
                <div>
                  <p className="text-[#4b5563]">Invoice Date</p>
                  <p className="mt-0.5 text-sm font-bold text-[#111827]">{data.invoiceDate || "—"}</p>
                </div>
              </div>
            </div>

            {/* Billed To */}
            <div className="mt-6">
              <p className="text-xs font-bold tracking-wider text-[#0284c7] uppercase">Billed To (Student)</p>
              <table className="mt-1.5 w-full border-collapse border border-[#d1d5db] text-xs">
                <tbody>
                  <tr className="border-b border-[#d1d5db]">
                    <td className="w-48 px-4 py-2 text-[#4b5563]">Student Name</td>
                    <td className="px-4 py-2 font-medium text-[#111827]">{data.studentName || "—"}</td>
                  </tr>
                  <tr className="border-b border-[#d1d5db]">
                    <td className="px-4 py-2 text-[#4b5563]">Designation / Program</td>
                    <td className="px-4 py-2 font-medium text-[#111827]">{data.designation || "—"}</td>
                  </tr>
                  <tr className="border-b border-[#d1d5db]">
                    <td className="px-4 py-2 text-[#4b5563]">College / Department</td>
                    <td className="px-4 py-2 text-[#111827]">{data.collegeName || "—"}</td>
                  </tr>
                  <tr className="border-b border-[#d1d5db]">
                    <td className="px-4 py-2 text-[#4b5563]">Phone</td>
                    <td className="px-4 py-2 text-[#111827]">{data.phone || "—"}</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-2 text-[#4b5563]">Email</td>
                    <td className="px-4 py-2 text-[#111827]">{data.email || "—"}</td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Invoice Details */}
            <div className="mt-6">
              <p className="text-xs font-bold tracking-wider text-[#0284c7] uppercase">Invoice Details</p>
              <table className="mt-1.5 w-full border-collapse border border-[#d1d5db] text-xs">
                <thead>
                  <tr className="bg-[#111827] text-white">
                    <th className="w-14 px-3 py-2.5 text-left font-bold">SR.</th>
                    <th className="px-3 py-2.5 text-left font-bold">DESCRIPTION</th>
                    <th className="w-16 px-3 py-2.5 text-center font-bold">QTY</th>
                    <th className="w-28 px-3 py-2.5 text-right font-bold">RATE (INR)</th>
                    <th className="w-32 px-3 py-2.5 text-right font-bold">AMOUNT (INR)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="px-3 py-3 align-top">1</td>
                    <td className="px-3 py-3">
                      <p className="font-bold text-[#111827]">
                        Internship Program — {data.designation || "Intern"}
                      </p>
                      <p className="mt-0.5 text-[#4b5563]">[{data.durationLabel || "1 - Month"}]</p>
                    </td>
                    <td className="px-3 py-3 text-center align-top">1</td>
                    <td className="px-3 py-3 text-right align-top">{data.amount}</td>
                    <td className="px-3 py-3 text-right align-top">{data.amount}</td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Total Box */}
            <div className="mt-6 flex justify-end">
              <table className="w-80 border-collapse border border-[#d1d5db] text-xs">
                <tbody>
                  <tr className="border-b border-[#d1d5db]">
                    <td colSpan={2} className="px-3 py-2 text-right font-bold text-[#111827]">
                      As applicable*
                    </td>
                  </tr>
                  <tr className="border-b border-[#d1d5db]">
                    <td className="px-3 py-2.5 font-bold text-[#111827]">TOTAL PAYABLE / RECEIVED</td>
                    <td className="px-3 py-2.5 text-right font-bold text-[#0284c7]">INR {data.amount}</td>
                  </tr>
                  <tr>
                    <td colSpan={2} className="px-3 py-2 text-[#4b5563]">
                      {numberToIndianWords(data.amount)}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Notes */}
            <div className="mt-8 text-xs">
              <p className="font-bold tracking-wider text-[#0284c7] uppercase">Notes</p>
              <ol className="mt-2 list-inside list-decimal space-y-1 text-[#4b5563]">
                <li>Issue this receipt only after confirming that the stated payment has been received.</li>
                <li>College / department approval for remote or hybrid supervision remains the student&apos;s responsibility.</li>
              </ol>
            </div>
          </div>

          {/* Footer Bar */}
          <div className="mt-10 bg-[#111827] px-4 py-2.5 text-center text-xs text-white">
            www.nvtechnology.in &nbsp;|&nbsp; harsh.nvtechnolabs@gmail.com &nbsp;|&nbsp; +91 9537412245
          </div>
        </div>
      }
    />
  );
}
