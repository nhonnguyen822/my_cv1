const DescriptionComponent = () => {
    return <>
        <section className="bg-white p-4 shadow-md rounded-2xl mb-2">
            <div className="relative flex items-center my-8 ">
                <div className="w-full border-t border-blue-500"></div>
                <span className="absolute bg-white px-4 text-2xl font-bold text-blue-500"> Description </span>
            </div>
            <p className={"text-sm"}>I am Nguyen Thanh Nhon, recent graduate of the full-stack development course at CodeGym
                Center in Da Nang.</p>
            <p><span className={"text-red-600 font-semibold text-sm "}>- My previous profession: </span>
                I worked as a worker in a packaging company for 6 years, never exposed to technology.
            </p>

            <p><span className={"text-red-600 font-semibold text-sm "}>- My current profession: </span>
                With the expertise accumulated at the center. I am eager to contribute my skills and experiences to the dynamic environment of your company and look forward to the opportunity to discuss how I can be a valuable asset to your team.
            </p>

        </section>
    </>
}
export default DescriptionComponent;