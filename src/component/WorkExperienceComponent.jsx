import codegymLogo from "../assets/code-gym-logo.jpg"
import {FaClock} from "react-icons/fa";
const WorkExperienceComponent = () => {
    const experiences = [
        {
            company: "CODEGYM DANANG",
            role: "Java Web Fullstack Developer",
            period: "2/2025 - 9/2025",
            logo: codegymLogo,
        }
    ];
    return<>
        <section className="bg-white p-4 shadow-md rounded-xl mt-6">
            {/* Tiêu đề có đường kẻ ngang */}
            <div className="relative flex items-center justify-center my-8">
                <div className="w-full border-t border-blue-500"></div>
                <span className="absolute bg-white px-4 text-2xl font-bold text-blue-500">
                    Work Experience
                </span>
            </div>

            {/* Danh sách kinh nghiệm làm việc */}
            <ul className="space-y-4">
                {experiences.map((exp, idx) => (
                    <li
                        key={idx}
                        className="flex items-center gap-4 p-4 border rounded-lg shadow-sm hover:shadow-md hover:border-blue-500 transition-all duration-300"
                    >
                        {/* Logo công ty */}
                        <img
                            src={exp.logo}
                            alt={exp.company}
                            className="w-16 h-16 object-contain rounded-lg border"
                        />

                        {/* Thông tin */}
                        <div className="flex-1">
                            <h3 className="text-lg font-bold text-gray-800">{exp.company}</h3>
                            <p className="text-gray-600">{exp.role}</p>
                            <p className="flex items-center text-sm text-gray-500 mt-1">
                                <FaClock className="mr-2 text-blue-500" /> {exp.period}
                            </p>
                        </div>
                    </li>
                ))}
            </ul>
        </section>
    </>
}

export default WorkExperienceComponent;