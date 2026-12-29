"use client";

import * as React from "react";
import { downloadOfferLetterPdf, type OfferLetterData } from "@/lib/doc-pdf";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { DocEditorShell } from "@/components/docs/doc-editor-shell";

const initialData: OfferLetterData = {
  mode: "offer",
  generateDate: "Tuesday, 28th December 2026",
  name: "Priyal Kalariya",
  phone: "9313250958",
  email: "priyalkalriya16@gmail.com",
  designation: "Python with AI & ML Intern",
  durationLabel: "three-month",
  startDate: "Monday, 4th Jan 2027",
  endDate: "31st March 2027",
  technologies: "React, Next.js, Node.js, MongoDB",
};

export function OfferLetterEditor() {
  const [data, setData] = React.useState<OfferLetterData>(initialData);
  const [downloading, setDownloading] = React.useState(false);

  const update = (field: keyof OfferLetterData) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setData((prev) => ({ ...prev, [field]: e.target.value }));

  const handleDownload = async () => {
    setDownloading(true);
    try {
      await downloadOfferLetterPdf(data);
    } finally {
      setDownloading(false);
    }
  };

  const fullName = data.name.trim() || "Priyal Kalariya";
  const firstName = fullName.split(/\s+/)[0] || fullName;

  return (
    <DocEditorShell
      title="Letter of Appointment & Recommendation"
      description="Edit the generate date, candidate name, phone, email, and intern designation, then download as a single-page PDF."
      downloading={downloading}
      onDownloadPdf={handleDownload}
      form={
        <>
          <div className="grid gap-1.5">
            <Label>Letter Template</Label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setData((prev) => ({ ...prev, mode: "offer" }))}
                className={cn(
                  "rounded-lg border px-3 py-2 text-xs font-semibold transition-colors",
                  data.mode === "offer"
                    ? "border-primary bg-primary text-primary-foreground"
                    : "bg-background text-muted-foreground hover:text-foreground"
                )}
              >
                Letter of Appointment
              </button>
              <button
                type="button"
                onClick={() => setData((prev) => ({ ...prev, mode: "lor" }))}
                className={cn(
                  "rounded-lg border px-3 py-2 text-xs font-semibold transition-colors",
                  data.mode === "lor"
                    ? "border-primary bg-primary text-primary-foreground"
                    : "bg-background text-muted-foreground hover:text-foreground"
                )}
              >
                Recommendation
              </button>
            </div>
          </div>

          <div className="grid gap-1.5">
            <Label htmlFor="offer-date">Generate Date</Label>
            <Input
              id="offer-date"
              value={data.generateDate}
              onChange={update("generateDate")}
              placeholder="Tuesday, 28th December 2026"
            />
          </div>

          <div className="grid gap-1.5">
            <Label htmlFor="offer-name">Candidate Full Name</Label>
            <Input
              id="offer-name"
              value={data.name}
              onChange={update("name")}
              placeholder="Priyal Kalariya"
            />
          </div>

          <div className="grid gap-1.5">
            <Label htmlFor="offer-phone">Phone No.</Label>
            <Input
              id="offer-phone"
              value={data.phone}
              onChange={update("phone")}
              placeholder="9313250958"
            />
          </div>

          <div className="grid gap-1.5">
            <Label htmlFor="offer-email">Candidate Email</Label>
            <Input
              id="offer-email"
              type="email"
              value={data.email}
              onChange={update("email")}
              placeholder="priyalkalriya16@gmail.com"
            />
          </div>

          <div className="grid gap-1.5">
            <Label htmlFor="offer-designation">Designation (Intern Role)</Label>
            <Input
              id="offer-designation"
              value={data.designation}
              onChange={update("designation")}
              placeholder="Python with AI & ML Intern"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="grid gap-1.5">
              <Label htmlFor="offer-duration">Duration</Label>
              <Input
                id="offer-duration"
                value={data.durationLabel}
                onChange={update("durationLabel")}
                placeholder="three-month"
              />
            </div>
            <div className="grid gap-1.5">
              <Label htmlFor="offer-start">Beginning Date</Label>
              <Input
                id="offer-start"
                value={data.startDate}
                onChange={update("startDate")}
                placeholder="Monday, 4th Jan 2027"
              />
            </div>
          </div>

          {data.mode === "lor" ? (
            <>
              <div className="grid gap-1.5">
                <Label htmlFor="offer-end">End Date</Label>
                <Input id="offer-end" value={data.endDate} onChange={update("endDate")} />
              </div>
              <div className="grid gap-1.5">
                <Label htmlFor="offer-tech">Technologies</Label>
                <Input
                  id="offer-tech"
                  value={data.technologies}
                  onChange={update("technologies")}
                  placeholder="React, Next.js, Node.js"
                />
              </div>
            </>
          ) : null}
        </>
      }
      preview={
        <div className="flex flex-col justify-between px-14 py-11 font-sans text-[#1f2937] print:h-[297mm] print:min-h-0 print:max-h-none">
          <div>
            {/* Header */}
            <div className="flex items-start justify-between border-b-2 border-[#38bdf8] pb-3">
              <div className="text-xs leading-5 text-[#4b5563]">
                <p>Web: www.nvtechnology.in</p>
                <p>Email: harsh.nvtechnolabs@gmail.com</p>
              </div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/docs/assets/nv-logo.jpeg" alt="NV Technolabs" className="h-11 w-auto object-contain" />
            </div>

            <h2 className="mt-9 text-center text-[27px] font-bold tracking-tight text-[#111827]">
              {data.mode === "offer" ? "Letter of Appointment" : "Letter Of Recommendation"}
            </h2>

            {data.mode === "offer" ? (
              <div className="mt-7 space-y-4 text-justify text-[13.5px] leading-6 text-[#1f2937]">
                <p>{data.generateDate || "Tuesday, 28th December 2026"}</p>

                <div className="pt-1 leading-6">
                  <p>Phone: {data.phone || "9313250958"} (M)</p>
                  <p>Email: {data.email || "priyalkalriya16@gmail.com"}</p>
                </div>

                <p className="pt-1">Dear {fullName},</p>

                <p>
                  Welcome to <strong className="font-bold text-[#111827]">NV Technolabs LLP</strong>. This letter is to
                  confirm an offer for an internship position as a{" "}
                  <strong className="font-bold text-[#111827]">
                    {data.designation || "Python with AI & ML Intern"}
                  </strong>{" "}
                  in our company beginning on{" "}
                  <strong className="font-bold text-[#111827]">
                    {data.startDate || "Monday, 4th Jan 2027"}
                  </strong>
                  . You will be working remotely from your location and reporting virtually to our Ahmedabad office.
                </p>

                <p>
                  During this {data.durationLabel || "three-month"} remote internship period, you will undergo online
                  training, collaborate with your team via our designated communication channels, and work on live
                  projects under the guidance of your reporting mentor. Your progress and deliverables will be appraised
                  regularly.
                </p>

                <p>
                  In addition to these terms, you will have to comply with the company&apos;s lawful remote-work
                  policies, data security standards, confidentiality agreements, and code of conduct, as established
                  from time to time, throughout your internship period. You will be expected to maintain regular
                  availability during standard working hours and use your own personal computer and reliable internet
                  connection for the duration of the engagement.
                </p>

                <p>
                  Do not hesitate to call or email us with any questions about your remote internship here. In the
                  meantime, we congratulate you on your selection and wish you a great learning experience with us. We
                  look forward to you joining the team and the positive contributions we believe you will make at{" "}
                  <strong className="font-bold text-[#111827]">NV Technolabs LLP</strong>. We assure you of our
                  support for your professional development and growth.
                </p>

                <p className="pt-2">Yours sincerely,</p>
              </div>
            ) : (
              <div className="mt-7 space-y-3.5 text-[13.5px] leading-6 text-[#1f2937]">
                <p>
                  <strong className="font-semibold text-[#111827]">Date:</strong> {data.generateDate || "DD Month YYYY"}
                </p>
                <p className="text-sm text-[#4b5563]">
                  Candidate: <strong className="text-[#111827]">{fullName}</strong> ({data.email})
                </p>

                <p>
                  This letter is to formally recommend <strong className="text-[#111827]">{fullName}</strong>, who
                  successfully completed a {data.durationLabel} internship at{" "}
                  <strong className="text-[#111827]">NV Technolabs LLP</strong> as a{" "}
                  <strong className="text-[#111827]">{data.designation}</strong>, from {data.startDate} to{" "}
                  {data.endDate}.
                </p>

                <p>
                  During the internship, {firstName} actively participated in various development activities and worked
                  on live projects under the guidance of our technical team.
                </p>

                <p>
                  Throughout the internship, {firstName} demonstrated a strong willingness to learn, problem-solving
                  abilities, technical understanding, and a professional approach towards assigned responsibilities.
                </p>

                <p>
                  {firstName} gained practical experience in technologies such as {data.technologies}, along with
                  exposure to software development practices, teamwork, project collaboration, and real-world
                  application development.
                </p>

                <p>
                  We are pleased to recommend {firstName} for future career opportunities and wish them continued
                  success in all future endeavors.
                </p>

                <div className="pt-2">
                  <p>Best Regards,</p>
                  <p className="mt-1 font-medium text-[#111827]">For NV Technolabs LLP</p>
                </div>
              </div>
            )}
          </div>

          {/* Footer Signatures */}
          <div className="mt-auto flex items-end justify-between pt-6">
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
