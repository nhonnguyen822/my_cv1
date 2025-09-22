import AwardsComponent from "./AwardsComponent";
import DescriptionComponent from "./DescriptionComponent";
import TechnicalSkillComponent from "./TechnicalSkillComponent";
import ProjectComponent from "./ProjectComponent";
import SoftSkillComponent from "./SoftSkillComponent";
import WorkExperienceComponent from "./WorkExperienceComponent";

const BodyComponent = () => {
    return  <>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Cột trái: Awards + Soft skills */}
            <div className="space-y-6">
                <AwardsComponent />
                <SoftSkillComponent />
                <WorkExperienceComponent/>
            </div>

            {/* Cột phải: Description + Technical skills */}
            <div className="md:col-span-2 space-y-6">
                <DescriptionComponent />
                <TechnicalSkillComponent />
            </div>
        </div>

        {/* Phần dự án để full width */}
        <ProjectComponent />
    </>

}

export default BodyComponent;