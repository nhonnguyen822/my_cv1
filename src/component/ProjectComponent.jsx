import imgDuAnMarketing from "../assets/du-an-auto-marketing.png";
import {FaGithub, FaInfoCircle} from "react-icons/fa";
import {useEffect, useState} from "react";
import ProjectDetailModal from "./ProjectDetailModal";

import autoMarketingProjectImg1 from "../assets/automarketing-project/Screenshot 2025-09-19 141153.png"
import autoMarketingProjectImg2 from "../assets/automarketing-project/Screenshot 2025-09-22 085953.png"
import autoMarketingProjectImg3 from "../assets/automarketing-project/Screenshot 2025-09-22 090551.png"
import autoMarketingProjectImg4 from "../assets/automarketing-project/Screenshot 2025-09-22 090620.png"
import autoMarketingProjectImg5 from "../assets/automarketing-project/Screenshot 2025-09-22 090725.png"
import autoMarketingProjectImg6 from "../assets/automarketing-project/Screenshot 2025-09-22 090814.png"
import autoMarketingProjectImg7 from "../assets/automarketing-project/Screenshot 2025-09-22 090826.png"
import autoMarketingProjectImg8 from "../assets/automarketing-project/Screenshot 2025-09-22 090943.png"


import hospitalManagementProjectImg1 from "../assets/hospital-managerment/hospital_management_1.png"
import hospitalManagementProjectImg2 from "../assets/hospital-managerment/hospital_management_2.png"
import hospitalManagementProjectImg3 from "../assets/hospital-managerment/hospital_management_3.png"
import hospitalManagementProjectImg4 from "../assets/hospital-managerment/hospital_management_4.png"
import hospitalManagementProjectImg5 from "../assets/hospital-managerment/hospital_management_5.png"
import hospitalManagementProjectImg6 from "../assets/hospital-managerment/hospital_management_6.png"

const ProjectComponent = () => {
    const [selectedProject, setSelectedProject] = useState(null);
    const [imgIndexes, setImgIndexes] = useState({});
    const projects = [
        {
            title: "HOSPITAL MANAGEMENT",
            role: "Developer Team",
            duration: "4 Weeks",
            img: imgDuAnMarketing,
            github: "https://github.com/yourname/warehouse",
            description: "Hospital Management System is a web application designed to support hospital staff in managing patient care, appointments, lab tests, billing, and internal hospital operations efficiently.",
            tasks: [
                "Patient check-in and get queue number",
                "Schedule appointments and view assigned rooms",
                "View test results and post-visit results",
                "Receive email notifications for follow-up appointments",
                "Reception: register patients with/without insurance",
                "Assign rooms and track patient progress",
                "Nurses: check vital signs and daily patient care",
                "Display queue numbers in waiting areas",
                "Doctors: general examination, prescribe tests, treatments, and medications",
                "Doctors: admit patients for inpatient care if needed",
                "Lab technicians: conduct tests, record results, and guide patients",
                "Cashiers: collect payments for consultations, tests, and medications",
                "Pharmacy staff: dispense medications according to prescriptions",
                "Admin: manage staff, departments, rooms, schedules, and permissions",
                "Head of department: assign doctors and nurses, monitor patient treatment",
                "Inpatient treatment: doctors prescribe tests, surgeries, medications, and discharge patients",
                "Nurses: manage assigned patient cases, daily care, and advance requests"
            ],
            images: [hospitalManagementProjectImg1, hospitalManagementProjectImg2,
                hospitalManagementProjectImg3,hospitalManagementProjectImg4,
                hospitalManagementProjectImg5,hospitalManagementProjectImg6],
        },
        {
            title: "AUTO MARKETING",
            role: "Developer Team",
            duration: "4 Weeks",
            img: imgDuAnMarketing,
            github: "https://github.com/vinhnd03/Auto-Marketing",
            description: "Hospital Management System is a web application designed to support hospital staff by digitizing daily operations. It reduces paperwork, improves efficiency, enhances data security, and helps lower administrative costs.",
            tasks: ["View app info and register account.",
                "Login/logout, manage password, top-up account.",
                "Create workspaces, connect social media, manage campaigns.",
                "Generate AI content, schedule and manage posts.",
                "Track revenue and customer growth.","Analyze plan popularity.",
                "Manage customer accounts."],
            images: [autoMarketingProjectImg1,autoMarketingProjectImg2,autoMarketingProjectImg3,
                autoMarketingProjectImg4,autoMarketingProjectImg5,autoMarketingProjectImg6,
                autoMarketingProjectImg7,autoMarketingProjectImg8],
        },
    ];

    useEffect(() => {
        const interval = setInterval(() => {
            setImgIndexes((prev) => {
                const newIndexes = { ...prev };
                projects.forEach((p, idx) => {
                    const current = prev[idx] ?? 0;
                    newIndexes[idx] = (current + 1) % p.images.length;
                });
                return newIndexes;
            });
        }, 2000); // 2 giây

        return () => clearInterval(interval);
    }, []);

    return (
        <section className="bg-white p-4 shadow-md rounded-xl mt-6">
            <div className="relative flex items-center justify-center my-8">
                <div className="w-full border-t border-blue-500"></div>
                <span className="absolute bg-white px-4 text-2xl font-bold text-blue-500">  Projects  </span>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
                {projects.map((project, idx) => (
                    <div
                        key={idx}
                        className="group flex flex-col md:flex-row items-center md:items-start gap-4 p-4 rounded-lg border shadow-sm hover:shadow-lg hover:border-red-500 transition-all duration-300"
                    >
                        {/* Hình ảnh */}
                        <div className="w-full md:w-32 h-40 md:h-24 flex items-center justify-center overflow-hidden rounded-md border">
                            <img
                                src={project.images[imgIndexes[idx] ?? 0]}
                                alt={project.title}
                                className="object-cover w-full h-full transform transition-transform duration-300 group-hover:scale-110"
                            />
                        </div>

                        {/* Nội dung */}
                        <div className="flex-1 text-center md:text-left transform transition-transform duration-300 group-hover:scale-105">
                            <h3 className="text-red-600 font-bold">{project.title}</h3>
                            <p className="text-sm text-gray-700">🔧 Role: {project.role}</p>
                            <p className="text-sm text-gray-700">⏳ Duration: {project.duration}</p>
                        </div>

                        {/* Link GitHub */}
                        <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-2 md:mt-0 p-2 bg-gray-700 text-white text-lg rounded-full hover:bg-red-600 transition flex items-center justify-center"
                        >
                            <FaGithub />
                        </a>

                        <button
                            onClick={() => setSelectedProject(project)}
                            className="p-2 bg-blue-500 text-white text-lg rounded-full hover:bg-blue-600 transition flex items-center justify-center"
                        >
                            <FaInfoCircle />
                        </button>
                    </div>
                ))}
            </div>

            {selectedProject && (
                <ProjectDetailModal
                    project={selectedProject}
                    onClose={() => setSelectedProject(null)}
                />
            )}
        </section>
    );
};

export default ProjectComponent;
