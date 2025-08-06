"use client";

import { useState } from "react";
import { FaFilePdf, FaDownload, FaFileAlt } from "react-icons/fa";

// Kiểu dữ liệu

type FileItem = {
  name: string;
  sha: string;
  viewLink: string;
  downloadLink: string;
};

type TabData = {
  title: string;
  files: FileItem[];
  digitalCerts: FileItem[];
};

type TabKey = "vnptca" | "smartca";

const data: Record<TabKey, TabData> = {
  vnptca: {
    title: "QUY CHẾ CHỨNG THỰC - CPS",
    files: [
      {
        name: "VNPT-CA CPS",
        sha: "8A5C7AE1F0D83BFD197C5B9EAA28DB74AE97107783FDE81CA4B89B405A79457A",
        viewLink: "#",
        downloadLink: "#",
      },
      {
        name: "VNPT SmartCA RS CPS",
        sha: "56dd7f51ac61f5d99e99dd784a68d3b2a0b01ec803958a0cd1321d3854a12f52",
        viewLink: "#",
        downloadLink: "#",
      },
    ],
    digitalCerts: [
      {
        name: "Danh sách chứng thư số đang hoạt động",
        sha: "02d78622cbd739664029f4cac2c2745aa898e220937c4d8c9824acbe4d0f3abb",
        viewLink: "#",
        downloadLink: "#",
      },
      {
        name: "Danh sách chứng thư số bị tạm dừng",
        sha: "fdbac139baf6ee0737e3f82d99bbeea9231f0213bc58ae26d293671d464fb5b6",
        viewLink: "#",
        downloadLink: "#",
      },
    ],
  },
  smartca: {
    title: "Tạm thời chưa có file",
    files: [],
    digitalCerts: [],
  },
};

export default function DownloadTabs() {
  const [tab, setTab] = useState<TabKey>("vnptca");
  const tabData: TabData = data[tab];

  return (
    <div className="max-w-4xl mx-auto p-4">
      <h1 className="text-3xl font-bold text-center mb-6">Danh mục tải về</h1>

      <div className="flex justify-center space-x-4 mb-6">
        <button
          className={`px-4 py-2 rounded ${
            tab === "vnptca" ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-700"
          }`}
          onClick={() => setTab("vnptca")}
        >
          VNPT CA
        </button>
        <button
          className={`px-4 py-2 rounded ${
            tab === "smartca" ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-700"
          }`}
          onClick={() => setTab("smartca")}
        >
          Smart CA
        </button>
      </div>

      <div className="bg-blue-50 rounded-lg p-4">
        <h2 className="text-blue-900 font-semibold uppercase mb-4">
          {tabData.title}
        </h2>

        {tabData.files.map((file: FileItem, index) => (
          <div
            key={index}
            className="flex items-center justify-between bg-white rounded-md shadow p-4 mb-3"
          >
            <div>
              <p className="font-semibold">
                {index + 1}. {file.name}
              </p>
              <p className="text-sm text-gray-500 break-all">Mã SHA256: {file.sha}</p>
            </div>
            <div className="flex space-x-3">
              <a href={file.viewLink} target="_blank" rel="noopener noreferrer">
                <FaFilePdf className="text-blue-600 text-xl" />
              </a>
              <a href={file.downloadLink} download>
                <FaDownload className="text-blue-600 text-xl" />
              </a>
            </div>
          </div>
        ))}

        {tabData.digitalCerts.length > 0 && (
          <div>
            <h3 className="text-blue-900 font-semibold uppercase mt-6 mb-4">
              DANH SÁCH CHỨNG THƯ SỐ
            </h3>
            {tabData.digitalCerts.map((cert: FileItem, index) => (
              <div
                key={index}
                className="flex items-center justify-between bg-white rounded-md shadow p-4 mb-3"
              >
                <div>
                  <p className="font-semibold">
                    {index + 1}. {cert.name}
                  </p>
                  <p className="text-sm text-gray-500 break-all">Mã SHA256: {cert.sha}</p>
                </div>
                <div className="flex space-x-3">
                  <a href={cert.viewLink} target="_blank" rel="noopener noreferrer">
                    <FaFileAlt className="text-blue-600 text-xl" />
                  </a>
                  <a href={cert.downloadLink} download>
                    <FaDownload className="text-blue-600 text-xl" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}