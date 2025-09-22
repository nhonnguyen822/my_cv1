import { useRef } from "react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import HeaderComponent from "./component/HeaderComponent";
import BodyComponent from "./component/BodyComponent";

function App() {
    const pageRef = useRef();

    const handleExportPDF = async () => {
        const element = pageRef.current;

        // Chụp toàn bộ trang thành ảnh
        const canvas = await html2canvas(element, {
            scale: 2,
            useCORS: true,
        });
        const imgData = canvas.toDataURL("image/png");

        // Tạo PDF
        const pdf = new jsPDF("p", "mm", "a4");
        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = pdf.internal.pageSize.getHeight();

        // Tính toán chiều cao ảnh để fit toàn bộ vào 1 trang
        const imgProps = pdf.getImageProperties(imgData);
        const imgHeight = (imgProps.height * pdfWidth) / imgProps.width;

        pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, imgHeight);

        pdf.save("cv.pdf");
    };

    return (
        <div className="min-h-screen bg-purple-100 p-6">
            <div
                ref={pageRef}
                className="max-w-5xl mx-auto bg-white shadow-2xl rounded-2xl overflow-hidden"
            >
                <HeaderComponent />
                <BodyComponent />
            </div>

            <div className="text-center mt-6">
                <button
                    onClick={handleExportPDF}
                    className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
                >
                    Export PDF
                </button>
            </div>
        </div>
    );
}

export default App;
