import { useState, useEffect } from "react";
import { FaTimes } from "react-icons/fa";

const CertificateDetailModal = ({ certificates, selectedId, onClose }) => {
    const [currentCert, setCurrentCert] = useState(null);
    const [currentImage, setCurrentImage] = useState("");

    // Khi mở modal, chọn chứng chỉ và ảnh mặc định
    useEffect(() => {
        if (selectedId) {
            const found = certificates.find((c) => c.id === selectedId);
            setCurrentCert(found);
            setCurrentImage(found?.images[0] || "");
        }
    }, [selectedId, certificates]);

    if (!currentCert) return null;

    return (
        <div className="fixed inset-0 flex items-center justify-center bg-black/70 z-50">
            <div className=" bg-white rounded-2xl shadow-xl
            w-[95%] max-w-sm h-[80vh]
            md:w-11/12 md:max-w-6xl md:h-[90vh]
            flex flex-col md:flex-row relative overflow-hidden">
                {/* Nút đóng */}
                <button
                    className="absolute top-3 right-3 flex items-center justify-center w-9 h-9 rounded-full bg-red-500 text-white hover:bg-red-600 transition"
                    onClick={onClose}
                >
                    <FaTimes />
                </button>

                {/* Sidebar trái (mobile = trên, desktop = trái) */}
                <div className="md:w-1/3 w-full bg-gray-50 border-b md:border-b-0 md:border-r overflow-y-auto p-4 h-40 md:h-auto">
                    <h4 className="text-base font-semibold text-gray-700 mb-3 border-b pb-2 hidden md:block">
                        Danh sách chứng chỉ
                    </h4>
                    <div className="flex md:flex-col gap-3 md:gap-4 overflow-x-auto md:overflow-x-hidden">
                        {certificates.map((cert) => (
                            <div
                                key={cert.id}
                                className={`flex-shrink-0 md:flex-shrink border rounded-lg cursor-pointer transition hover:shadow-md ${
                                    currentCert.id === cert.id
                                        ? "border-blue-500 bg-white shadow"
                                        : "border-gray-200"
                                }`}
                                onClick={() => {
                                    setCurrentCert(cert);
                                    setCurrentImage(cert.images[0]);
                                }}
                            >
                                <img
                                    src={cert.images[0]}
                                    alt={cert.title}
                                    className="w-32 md:w-full h-24 rounded-md object-cover"
                                />
                                <p className="text-xs p-2 text-gray-700 line-clamp-2 hidden md:block">
                                    {cert.title}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Nội dung phải */}
                <div className="md:w-2/3 w-full flex flex-col items-center p-4 md:p-6 overflow-y-auto">
                    <h3 className="text-lg md:text-xl font-bold text-gray-800 mb-2 text-center">
                        {currentCert.title}
                    </h3>
                    <p className="text-xs md:text-sm text-gray-500 mb-4">
                        📅 Ngày cấp: {currentCert.date}
                    </p>

                    {/* Ảnh lớn */}
                    <div className="flex-1 flex items-center justify-center w-full">
                        <div className="border-2 md:border-4 border-gray-200 rounded-xl shadow bg-white p-1 md:p-2 w-full md:w-auto">
                            <img
                                src={currentImage}
                                alt={currentCert.title}
                                className="max-h-[50vh] md:max-h-[65vh] w-full md:w-auto rounded-md object-contain"
                            />
                        </div>
                    </div>

                    {/* Thumbnail nhỏ */}
                    {currentCert.images.length > 1 && (
                        <div className="flex flex-wrap justify-center gap-2 mt-4 md:mt-6">
                            {currentCert.images.map((img, idx) => (
                                <img
                                    key={idx}
                                    src={img}
                                    alt={`thumb-${idx}`}
                                    className={`w-16 h-12 md:w-24 md:h-16 rounded-md object-cover cursor-pointer transition border-2 ${
                                        img === currentImage
                                            ? "border-blue-500"
                                            : "border-gray-300 hover:border-blue-400"
                                    }`}
                                    onClick={() => setCurrentImage(img)}
                                />
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default CertificateDetailModal;
