export default function HeroLeft2({ children }) {
    return (
        <>
            <section className="text-gray-600 body-font">
                <div className="container mx-auto flex px-5 py-24 md:flex-row flex-col items-center">
                    <div className="lg:max-w-lg lg:w-full md:w-1/2 w-5/6 mb-10 md:mb-0">
                        <img className="object-cover object-center rounded" alt="hero" src="https://dummyimage.com/720x600" />
                    </div>
                    <div className="lg:flex-grow md:w-1/2 lg:pl-24 md:pl-16 flex flex-col md:items-start md:text-left items-center text-center">
                        <h1 className="title-font sm:text-4xl text-3xl mb-8 font-medium text-gray-900">Step3
                        </h1>
                        <h1 className="title-font sm:text-4xl text-3xl mb-4 font-medium text-gray-900">최적화가 되어진 일정이 표시됩니다!
                            <br className="hidden lg:inline-block" />
                        </h1>
                        <p className="mb-8 leading-relaxed">각 장소의 머무는 시간등을 고려하여 일정이 생성됩니다. 지도에 순서에 따라 STEP별로 표시되며, 예상 소요시간이 표시됩니다. 일정을 저장하실수도 있습니다!</p>
                    </div>
                </div>
            </section>
            <div>{children}</div>
        </>
    );
}