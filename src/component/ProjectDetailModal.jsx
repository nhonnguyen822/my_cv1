import { useEffect, useRef, useState } from "react";
import {
    FaTimes,
    FaArrowLeft,
    FaArrowRight,
    FaReact,
    FaGoogle,
    FaFacebook,
} from "react-icons/fa";
import {
    SiCloudinary,
    SiJsonwebtokens,
    SiMysql,
    SiOpenai,
    SiSpring,
} from "react-icons/si";

const ProjectDetailModal = ({ project, onClose,techStack = [] }) => {
    const [currentImg, setCurrentImg] = useState(0);
    const [hoveredTech, setHoveredTech] = useState(null);
    const timeoutRef = useRef(null);

    const thumbnailsRef = useRef(null);
    const techStackRef = useRef(null);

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

    const handleMouseEnter = (techName) => {
        clearTimeout(timeoutRef.current);
        timeoutRef.current = setTimeout(() => {
            setHoveredTech(techName);
        }, 300);
    };

    const handleMouseLeave = () => {
        clearTimeout(timeoutRef.current);
        timeoutRef.current = setTimeout(() => {
            setHoveredTech(null);
        }, 300);
    };

    const scrollLeft = (ref) => {
        if (ref.current) {
            ref.current.scrollBy({ left: -120, behavior: "smooth" });
        }
    };
    const scrollRight = (ref) => {
        if (ref.current) {
            ref.current.scrollBy({ left: 120, behavior: "smooth" });
        }
    };

    // const techStack = project.techStack || [
    //     { name: "React", icon: <FaReact className="text-sky-500" /> },
    //     { name: "Spring", icon: <SiSpring className="text-green-600" /> },
    //     { name: "OpenAI", icon: <SiOpenai className="text-orange-500" /> },
    //     { name: "MySQL", icon: <SiMysql className="text-blue-600" /> },
    //     { name: "Cloudinary", icon: <SiCloudinary className="text-indigo-400" /> },
    //     { name: "Google", icon: <FaGoogle className="text-red-500" /> },
    //     { name: "Facebook", icon: <FaFacebook className="text-blue-500" /> },
    //     { name: "JWT", icon: <SiJsonwebtokens className="text-gray-700" /> },
    // ];

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-2">
            <div className="bg-white rounded-xl shadow-lg w-full max-w-4xl h-[90vh] p-4 md:p-6 relative flex flex-col">
                {/* Close button */}
                <button
                    onClick={onClose}
                    className="absolute top-3 right-3 text-gray-700 hover:text-red-600 text-xl"
                >
                    <FaTimes />
                </button>

                {/* Layout chính */}
                <div className="flex flex-col md:flex-row gap-6 flex-1 overflow-hidden md:items-center">
                    {/* Trái: Info */}
                    <div className="md:w-1/3 w-full overflow-y-auto pr-2 flex md:items-center">
                        <div>
                            <h2 className="text-xl font-bold text-blue-500 mb-3">
                                {project.title}
                            </h2>
                            <p className="text-sm text-gray-700 mb-3">{project.description}</p>

                            <h3 className="font-semibold text-gray-800 mb-2">Tasks:</h3>
                            <ul className="space-y-2 text-sm text-gray-700">
                                {project.tasks.map((task, idx) => (
                                    <li
                                        key={idx}
                                        className="relative pl-5 before:absolute before:left-0 before:top-2 before:w-2 before:h-2 before:rounded-full before:bg-blue-500"
                                    >
                                        {task}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    {/* Phải: Slideshow + Thumbnails + Tech stack */}
                    <div className="md:w-2/3 w-full flex flex-col overflow-y-auto">
                        {/* Slideshow */}
                        <div className="relative w-full h-32 md:h-56 rounded-md border overflow-hidden flex items-center justify-center bg-gray-50">
                            <img
                                src={project.images[currentImg]}
                                alt={`Slide ${currentImg + 1}`}
                                className="object-contain max-w-full max-h-full"
                            />
                            <button
                                onClick={prevImage}
                                className="absolute left-2 top-1/2 -translate-y-1/2 bg-gray-700 text-white p-1 rounded-full hover:bg-red-600"
                            >
                                <FaArrowLeft />
                            </button>
                            <button
                                onClick={nextImage}
                                className="absolute right-2 top-1/2 -translate-y-1/2 bg-gray-700 text-white p-1 rounded-full hover:bg-red-600"
                            >
                                <FaArrowRight />
                            </button>
                        </div>

                        {/* Thumbnails */}
                        <div className="relative w-full mt-3 mb-4">
                            <button
                                onClick={() => scrollLeft(thumbnailsRef)}
                                className="absolute left-0 top-1/2 -translate-y-1/2 bg-gray-200 p-1 rounded-full shadow hover:bg-gray-300 z-10"
                            >
                                <FaArrowLeft />
                            </button>
                            <div
                                ref={thumbnailsRef}
                                className="flex gap-2 overflow-hidden scroll-smooth mx-6"
                            >
                                {project.images.map((img, idx) => (
                                    <img
                                        key={idx}
                                        src={img}
                                        alt={`Thumbnail ${idx + 1}`}
                                        className={`w-12 h-12 md:w-16 md:h-16 object-contain rounded-md cursor-pointer border-2 ${
                                            currentImg === idx ? "border-blue-500" : "border-gray-300"
                                        }`}
                                        onClick={() => setCurrentImg(idx)}
                                    />
                                ))}
                            </div>
                            <button
                                onClick={() => scrollRight(thumbnailsRef)}
                                className="absolute right-0 top-1/2 -translate-y-1/2 bg-gray-200 p-1 rounded-full shadow hover:bg-gray-300 z-10"
                            >
                                <FaArrowRight />
                            </button>
                        </div>

                        {/* Tech stack */}
                        <div className="relative w-full flex items-center border rounded-md p-2 mt-auto">
                            {/* Text bên trái */}
                            <div className="w-1/4 flex justify-center">
                                <p
                                    className={`text-sm font-semibold transition-all duration-300 ${
                                        hoveredTech ? "text-red-500" : "text-blue-500"
                                    }`}
                                >
                                    {hoveredTech || "Technologies"}
                                </p>
                            </div>

                            {/* Icon scroll bên phải */}
                            <div className="w-3/4 relative flex items-center">
                                <button
                                    onClick={() => scrollLeft(techStackRef)}
                                    className="absolute left-0 bg-gray-200 p-1 rounded-full shadow hover:bg-gray-300 z-10"
                                >
                                    <FaArrowLeft />
                                </button>
                                <div
                                    ref={techStackRef}
                                    className="flex gap-3 overflow-hidden scroll-smooth mx-6"
                                >
                                    {techStack.map((tech, idx) => (
                                        <div
                                            key={idx}
                                            className="flex items-center justify-center w-12 h-12 md:w-14 md:h-14 rounded-lg cursor-pointer transition-all duration-300 hover:scale-110 hover:bg-gray-100 shrink-0"
                                            onMouseEnter={() => handleMouseEnter(tech.name)}
                                            onMouseLeave={handleMouseLeave}
                                        >
                                            <div className="text-xl md:text-2xl">{tech.icon}</div>
                                        </div>
                                    ))}
                                </div>
                                <button
                                    onClick={() => scrollRight(techStackRef)}
                                    className="absolute right-0 bg-gray-200 p-1 rounded-full shadow hover:bg-gray-300 z-10"
                                >
                                    <FaArrowRight />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProjectDetailModal;
