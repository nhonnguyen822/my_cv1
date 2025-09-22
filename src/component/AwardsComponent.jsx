import { useState } from "react";
import khoaKanban from "../assets/Screenshot 2025-03-01 185208.png";
import hocCachHoc from "../assets/Screenshot 2025-03-01 185713.png";
import CertificateDetailModal from "./CertificateDetailModal";
import { FaBookOpen, FaProjectDiagram } from "react-icons/fa";

const AwardsComponent = () => {
    const certificates = [
        {
            id: 1,
            title: "KBX - Kanban 2.0",
            date: "28/02/2025",
            icon: <FaProjectDiagram className="text-blue-500 text-xl" />,
            images: [khoaKanban],
        },
        {
            id: 2,
            title: "LHX - Học cách học 2.0",
            date: "31/05/2023",
            icon: <FaBookOpen className="text-green-500 text-xl" />,
            images: [hocCachHoc],
        },
    ];

    const [selectedId, setSelectedId] = useState(null);

    return (
        <section className="bg-white shadow-md rounded-xl mt-6 ml-4">
            {/* Tiêu đề có đường kẻ ngang */}
            <div className="relative flex items-center justify-center my-6 ">
                <div className="w-full border-t border-blue-500"></div>
                <span className="absolute bg-white px-4 text-2xl font-bold text-blue-500">
                    Awards
                </span>
            </div>

            {/* Danh sách chứng chỉ */}
            <ul className="space-y-3">
                {certificates.map((cert) => (
                    <li
                        key={cert.id}
                        className="flex items-center gap-3 border rounded-lg shadow-sm hover:shadow-md hover:border-blue-500 transition-all duration-300 cursor-pointer p-3"
                        onClick={() => setSelectedId(cert.id)}
                    >
                        {cert.icon}
                        <div>
                            <span className="text-gray-800 font-medium block">{cert.title}</span>
                            <span className="text-sm text-gray-500">{cert.date}</span>
                        </div>
                    </li>
                ))}
            </ul>

            {/* Modal chi tiết */}
            {selectedId && (
                <CertificateDetailModal
                    certificates={certificates}
                    selectedId={selectedId}
                    onClose={() => setSelectedId(null)}
                />
            )}
        </section>
    );
};

export default AwardsComponent;
