import React from "react";
import { FiDownload, FiExternalLink } from "react-icons/fi";
import Navbar from "./Navbar";
import resume from "../assets/resume/Divyanshu_Software_Developer_Resume.pdf";

const Resume = () => (
  <div className="bg-graph min-h-screen pt-[68px]">
    <Navbar />
    <main className="mx-auto max-w-6xl px-5 py-8 sm:px-8">
      <div className="flex flex-col justify-between gap-5 border-b border-gray-700 pb-6 sm:flex-row sm:items-end">
        <div>
          <p className="section-label mb-2">Resume</p>
          <h1 className="section-title">Divyanshu Chauhan</h1>
          <p className="section-copy mt-2">Full-stack developer</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a
            href={resume}
            download="Divyanshu_Chauhan_Resume.pdf"
            className="button-primary"
          >
            Download PDF <FiDownload aria-hidden="true" />
          </a>
          <a
            href={resume}
            target="_blank"
            rel="noopener noreferrer"
            className="button-secondary"
          >
            Open PDF <FiExternalLink aria-hidden="true" />
          </a>
        </div>
      </div>

      <iframe
        src={resume}
        title="Divyanshu Chauhan's resume"
        className="mt-6 h-[calc(100vh-13rem)] min-h-[700px] w-full rounded-md border border-gray-700 bg-white"
      />
    </main>
  </div>
);

export default Resume;
