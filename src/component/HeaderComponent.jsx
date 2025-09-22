import { useState } from "react";
import { FaBirthdayCake, FaEnvelope, FaFacebook, FaGithub, FaPhoneAlt } from "react-icons/fa";
import avatarImg from "../assets/avatar.png";

const HeaderComponent = () => {
    const [avatar, setAvatar] = useState(null);

    // Xử lý khi chọn ảnh
    const handleAvatarChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setAvatar(URL.createObjectURL(file));
        }
    };

    return (
        <div className="bg-blue-100 p-6 rounded-2xl shadow-md mb-6">
            <div className="grid grid-cols-1 md:grid-cols-12 items-center gap-6">
                {/* Avatar */}
                <div className="flex justify-center md:col-span-2">
                    <label className="cursor-pointer relative">
                        <img
                            src={avatar || avatarImg}
                            alt="avatar"
                            className="w-28 h-28 md:w-32 md:h-32 rounded-full object-cover shadow-md border-4 border-purple-300"
                        />
                        <input
                            type="file"
                            accept="image/*"
                            onChange={handleAvatarChange}
                            className="hidden"
                        />
                    </label>
                </div>

                {/* Info */}
                <div className="text-center md:text-left md:col-span-6">
                    <h1 className="text-2xl md:text-3xl font-bold text-purple-800">
                        NGUYEN THANH NHON
                    </h1>
                    <h2 className="text-lg md:text-2xl font-bold tracking-wide text-gray-800">
                        JAVA WEB FULLSTACK DEVELOPER
                    </h2>
                    <p className="text-sm mt-2 text-gray-700 flex items-center justify-center md:justify-start gap-2">
                        <FaBirthdayCake className="text-pink-500" /> 25 - 03 - 1997
                    </p>
                </div>

                {/* Contact */}
                {/* Contact */}
                <div className="space-y-3 text-sm md:text-lg text-gray-700 text-left md:col-span-4 pl-4 md:pl-0">
                    <a
                        href="tel:0764843894"
                        className="group flex items-center gap-3 hover:text-red-500 transition"
                    >
                        <FaPhoneAlt className="text-green-600 text-xl group-hover:scale-125 transition-transform" />
                        <span>0985.245.360</span>
                    </a>

                    <a
                        href="mailto:nguyennhon822@gmail.com"
                        className="flex items-center gap-3 hover:text-red-500 transition"
                    >
                        <FaEnvelope className="text-purple-600 text-xl hover:scale-110 transition-transform" />
                        nguyennhon822@gmail.com
                    </a>

                    <a
                        href="https://www.facebook.com/nhon.nguyen.9803150"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3 hover:text-red-500 transition"
                    >
                        <FaFacebook className="text-blue-600 text-xl hover:scale-110 transition-transform" />
                        kimtim127602@gmail.com
                    </a>

                    <a
                        href="https://github.com/nhonnguyen822"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3 hover:text-red-500 transition"
                    >
                        <FaGithub className="text-gray-800 text-xl hover:scale-110 transition-transform" />
                        github.com/nhonnguyen822
                    </a>
                </div>
            </div>
        </div>
    );
};

export default HeaderComponent;
