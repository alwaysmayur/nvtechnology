"use client";

import * as React from "react";
import { downloadCertificatePdf, type CertificateData } from "@/lib/doc-pdf";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { DocEditorShell } from "@/components/docs/doc-editor-shell";

const initialData: CertificateData = {
  name: "Mayur Parmar",
  designation: "Python AI & ML Developer",
  durationLabel: "three-month",
  startDate: "1st July 2022",
  endDate: "30th September 2022",
};

export function CertificateEditor() {
  const [data, setData] = React.useState<CertificateData>(initialData);
  const [downloading, setDownloading] = React.useState(false);

  const update = (field: keyof CertificateData) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setData((prev) => ({ ...prev, [field]: e.target.value }));

  const handleDownload = async () => {
    setDownloading(true);
    try {
      await downloadCertificatePdf(data);
    } finally {
      setDownloading(false);
    }
  };

  const fullName = data.name.trim() || "Intern Name";
  const firstName = fullName.split(/\s+/)[0] || fullName;

  return (
    <DocEditorShell
      title="Internship Certificate Generator"
      description="Edit the intern name, designation, and period of internship, then download a print-ready PDF."
      downloading={downloading}
      onDownloadPdf={handleDownload}
      form={
        <>
          <div className="grid gap-1.5">
            <Label htmlFor="cert-name">Intern Full Name</Label>
            <Input id="cert-name" value={data.name} onChange={update("name")} placeholder="e.g. Mayur Parmar" />
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor="cert-designation">Designation (Intern Role)</Label>
            <Input
              id="cert-designation"
              value={data.designation}
              onChange={update("designation")}
              placeholder="e.g. Python AI & ML Developer"
            />
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor="cert-duration">Internship Duration</Label>
            <Input
              id="cert-duration"
              value={data.durationLabel}
              onChange={update("durationLabel")}
              placeholder="e.g. three-month"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="grid gap-1.5">
              <Label htmlFor="cert-start">Period From</Label>
              <Input
                id="cert-start"
                value={data.startDate}
                onChange={update("startDate")}
                placeholder="1st July 2022"
              />
            </div>
            <div className="grid gap-1.5">
              <Label htmlFor="cert-end">Period To</Label>
              <Input
                id="cert-end"
                value={data.endDate}
                onChange={update("endDate")}
                placeholder="30th September 2022"
              />
            </div>
          </div>
        </>
      }
      preview={
        <div className="flex flex-col justify-between px-16 py-14 font-sans text-[#1f2937]">
          {/* Header */}
          <div>
            <div className="flex items-start justify-between border-b-2 border-[#38bdf8] pb-4">
              <div className="text-xs leading-5 text-[#4b5563]">
                <p>Web: www.nvtechnology.in</p>
                <p>Email: harsh.nvtechnolabs@gmail.com</p>
              </div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/docs/assets/nv-logo.jpeg" alt="NV Technolabs" className="h-12 w-auto object-contain" />
            </div>

            <h2 className="mt-16 text-center text-[32px] font-bold tracking-tight text-[#111827]">
              Internship Certificate
            </h2>

            <p className="mt-10 text-center text-base font-semibold text-[#111827]">
              To Whom It May Concern
            </p>

            <div className="mt-10 text-justify space-y-5 text-[15px] leading-7 text-[#1f2937]">
              <p>
                This is to certify that <strong className="font-bold text-[#111827]">{fullName}</strong> has
                successfully completed a {data.durationLabel || "three-month"} remote internship as a{" "}
                <strong className="font-bold text-[#111827]">{data.designation || "Software Developer"}</strong> at{" "}
                <strong className="font-bold text-[#111827]">NV Technolabs LLP</strong>, from{" "}
                <strong className="font-bold text-[#111827]">{data.startDate || "Start Date"}</strong> to{" "}
                <strong className="font-bold text-[#111827]">{data.endDate || "End Date"}</strong>.
              </p>
              <p>
                During this period, {firstName} underwent online training, collaborated with the team through our
                designated communication channels, and worked on live projects under the guidance of a reporting mentor.{" "}
                {firstName}&apos;s progress and deliverables were appraised regularly.
              </p>
              <p>
                {firstName} performed well, showed dedication and a strong willingness to learn, and complied with the
                company&apos;s remote-work policies, data security standards and code of conduct throughout the
                internship.
              </p>
              <p>
                We thank {firstName} for the contributions made to the team and wish {firstName} every success in future
                endeavors.
              </p>
              <p className="pt-2">Yours sincerely,</p>
            </div>
          </div>

          {/* Footer Signatures */}
          <div className="mt-16 flex items-end justify-between ">
            <div className="flex items-end gap-12">
              <div>
                <div className="mb-2 flex h-14 items-end">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/docs/assets/sig-harsh.png" alt="Harsh Pathak signature" className="h-[34px] w-auto object-contain" />
                </div>
                <p className="text-sm font-bold text-[#111827]">Harsh Pathak</p>
                <p className="text-sm text-[#374151]">Co-Founder &amp; CEO</p>
                <p className="text-sm text-[#374151]">NV Technolabs LLP</p>
              </div>
              <div>
                <div className="mb-2 flex h-14 items-end">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/docs/assets/sig-mayur.png" alt="Mayur Parmar signature" className="h-[54px] w-auto object-contain" />
                </div>
                <p className="text-sm font-bold text-[#111827]">Mayur Parmar</p>
                <p className="text-sm text-[#374151]">Co-Founder &amp; CTO</p>
                <p className="text-sm text-[#374151]">NV Technolabs LLP</p>
              </div>
            </div>

            <div className="text-right text-sm leading-5 text-[#374151]">
              <p>21/Ghanshyamnagar,</p>
              <p>Ranip Ahmedabad, 382480</p>
              <p>+91 9537412245</p>
            </div>
          </div>
        </div>
      }
    />
  );
}
