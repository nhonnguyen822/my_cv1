import { FaUsers, FaComments, FaClock, FaLightbulb, FaSyncAlt } from "react-icons/fa";

const SoftSkillComponent = () => {
    const softSkills = [
        { name: "Teamwork", icon: <FaUsers className="text-blue-500" /> },
        { name: "Communication skills", icon: <FaComments className="text-green-500" /> },
        { name: "Time management", icon: <FaClock className="text-yellow-500" /> },
        { name: "Problem Solving", icon: <FaLightbulb className="text-orange-500" /> },
        { name: "Adaptability", icon: <FaSyncAlt className="text-purple-500" /> },
    ];

    return (
        <section className="bg-white p-4 shadow-md rounded-xl mt-6">
            {/* Tiêu đề có đường kẻ ngang */}
            <div className="relative flex items-center justify-center my-8">
                <div className="w-full border-t border-blue-500"></div>
                <span className="absolute bg-white px-4 text-2xl font-bold text-blue-500">
                    Soft Skills
                </span>
            </div>

            {/* Danh sách kỹ năng mềm */}
            <ul className="space-y-3">
                {softSkills.map((skill, idx) => (
                    <li
                        key={idx}
                        className="flex items-center gap-3 p-3 border rounded-lg shadow-sm hover:shadow-md hover:border-blue-500 transition-all duration-300"
                    >
                        {skill.icon}
                        <span className="text-gray-800 font-medium">{skill.name}</span>
                    </li>
                ))}
            </ul>
        </section>
    );
};

export default SoftSkillComponent;
