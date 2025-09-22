import {FaBootstrap, FaCss3Alt, FaDatabase, FaHtml5, FaJava, FaJsSquare, FaReact} from "react-icons/fa";

import htmlLogo from "../assets/html-logo.webp";
import cssLogo from "../assets/css-logo.png";
import jsLogo from "../assets/js-logo.png";
import javaLogo from "../assets/java-logo.png";
import reactLogo from "../assets/react-js-logo.png";
import springBootLogo from "../assets/spring-boot-logo.png";
import springMvcLogo from "../assets/spring-mvc-logo.png";
import sqlLogo from "../assets/sql-logo.png";

const TechnicalSkillComponent = () => {
    const groups = [
        {
            title: "Language",
            items: [
                { key: "html", label: "HTML", img: htmlLogo },
                { key: "css", label: "CSS", img: cssLogo },
                { key: "js", label: "JavaScript", img: jsLogo },
                { key: "jv", label: "Java", img: javaLogo },
            ],
        },
        {
            title: "Database",
            items: [{ key: "sql", label: "MySQL", img: sqlLogo }],
        },
        {
            title: "Framework / Backend",
            items: [
                { key: "spring-boot", label: "Spring Boot", img: springBootLogo },
                { key: "spring-mvc", label: "Spring MVC", img: springMvcLogo },
            ],
        },
        {
            title: "Frontend / UI",
            items: [{ key: "react", label: "React.js", img: reactLogo }],
        },
    ];
    return <>
        <section className="bg-white p-4 shadow-md rounded-2xl mb-2">
            <div className="relative flex items-center my-8 ">
                <div className="w-full border-t border-blue-500"></div>
                <span className="absolute bg-white px-4 text-2xl font-bold text-blue-500"> Technology </span>
            </div>
            <div className="space-y-8">
                {groups.map((group) => (
                    <div key={group.title}>
                        <h4 className="font-semibold mb-4 border-b pb-2">
                            {group.title}
                        </h4>
                        <div className="flex flex-wrap gap-6">
                            {group.items.map((item) => (
                                <div
                                    key={item.key}
                                    className="flex flex-col items-center p-1 rounded-xl hover:shadow-lg transition duration-200 group bg-gray-50 w-28"
                                >
                                    <div className="flex items-center justify-center w-20 h-20 mb-3">
                                        <img
                                            src={item.img}
                                            alt={item.label}
                                            className="max-w-full max-h-full object-contain group-hover:scale-110 transition-transform"
                                        />
                                    </div>
                                    <div className="text-sm font-medium text-gray-700 group-hover:text-red-600 transition-colors text-center">
                                        {item.label}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    </>
}
export default TechnicalSkillComponent;