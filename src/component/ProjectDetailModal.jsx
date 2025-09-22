import { useEffect, useState } from "react";
import { FaTimes, FaArrowLeft, FaArrowRight } from "react-icons/fa";

const ProjectDetailModal = ({ project, onClose }) => {
    const [currentImg, setCurrentImg] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentImg((prev) => (prev + 1) % project.images.length);
        }, 3000);
        return () => clearInterval(interval);
    }, [project.images.length]);

    const prevImage = () => {
        setCurrentImg((prev) =>
            prev === 0 ? project.images.length - 1 : prev - 1
        );
    };

    const nextImage = () => {
        setCurrentImg((prev) => (prev + 1) % project.images.length);
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-2">
            <div className="bg-white rounded-xl shadow-lg w-full max-w-sm md:max-w-5xl p-4 md:p-6 relative max-h-[90vh] md:max-h-[80vh] overflow-hidden">

                {/* Close button */}
                <button
                    onClick={onClose}
                    className="absolute top-3 md:top-4 right-3 md:right-4 text-gray-700 hover:text-red-600 text-lg md:text-xl"
                >
                    <FaTimes />
                </button>

                {/* Layout: flex-row desktop, flex-col mobile */}
                <div className="flex flex-col md:flex-row h-full">

                    {/* Thông tin (bên trái) */}
                    <div className="md:w-1/3 w-full pr-2 md:pr-6 overflow-y-auto max-h-[calc(90vh-2rem)] md:max-h-[calc(80vh-2.5rem)]">
                        <h2 className="text-lg md:text-2xl font-bold text-blue-500 mb-2 md:mb-4">{project.title}</h2>
                        <p className="text-xs md:text-base text-gray-700 mb-2 md:mb-4">{project.description}</p>

                        <h3 className="font-semibold text-gray-800 mb-1 md:mb-2 text-sm md:text-base">Tasks:</h3>
                        <ul className="mb-2 md:mb-4 text-gray-700 list-none">
                            {project.tasks.map((task, idx) => (
                                <li
                                    key={idx}
                                    className="relative pl-5 md:pl-6 mb-1 md:mb-2 before:absolute before:left-0 before:top-1/2 before:-translate-y-1/2 before:w-3 before:h-3 before:rounded-full before:bg-blue-500 text-xs md:text-base"
                                >
                                    {task}
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Hình ảnh (bên phải) */}
                    <div className="md:w-2/3 w-full flex flex-col justify-center items-center overflow-y-auto max-h-[calc(90vh-2rem)] md:max-h-[calc(80vh-2.5rem)]">

                        {/* Slideshow căn giữa */}
                        <div className="relative w-full h-40 md:h-64 flex items-center justify-center overflow-hidden rounded-md border mb-2 md:mb-4">
                            <img
                                src={project.images[currentImg]}
                                alt={`Slide ${currentImg + 1}`}
                                className="object-cover w-full h-full max-h-full transition-transform duration-500"
                            />
                            <button
                                onClick={prevImage}
                                className="absolute left-1 md:left-2 top-1/2 transform -translate-y-1/2 bg-gray-700 text-white p-1 md:p-2 rounded-full hover:bg-red-600"
                            >
                                <FaArrowLeft className="text-sm md:text-base" />
                            </button>
                            <button
                                onClick={nextImage}
                                className="absolute right-1 md:right-2 top-1/2 transform -translate-y-1/2 bg-gray-700 text-white p-1 md:p-2 rounded-full hover:bg-red-600"
                            >
                                <FaArrowRight className="text-sm md:text-base" />
                            </button>
                        </div>

                        {/* Thumbnails luôn nằm dưới slideshow */}
                        <div className="flex gap-1 md:gap-2 overflow-x-auto mt-2 md:mt-4">
                            {project.images.map((img, idx) => (
                                <img
                                    key={idx}
                                    src={img}
                                    alt={`Thumbnail ${idx + 1}`}
                                    className={`w-12 h-12 md:w-20 md:h-20 object-cover rounded-md cursor-pointer border-2 ${
                                        currentImg === idx ? "border-blue-500" : "border-gray-300"
                                    }`}
                                    onClick={() => setCurrentImg(idx)}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProjectDetailModal;
