export default function HeroLeft({ children }) {
    return (
        <>
            <section className="text-gray-600 body-font">
                <div className="container mx-auto flex px-5 py-24 md:flex-row flex-col items-center">
                    <div className="lg:max-w-lg lg:w-full md:w-1/2 w-5/6 mb-10 md:mb-0">
                        <img className="object-cover object-center rounded" alt="hero" src="https://dummyimage.com/720x600" />
                    </div>
                    <div className="lg:flex-grow md:w-1/2 lg:pl-24 md:pl-16 flex flex-col md:items-start md:text-left items-center text-center">
                        <h1 className="title-font sm:text-4xl text-3xl mb-8 font-medium text-gray-900">Step 1
                        </h1>
                        <h1 className="title-font sm:text-4xl text-3xl mb-4 font-medium text-gray-900">화면 상단의 생성 버튼을 눌러주세요!
                            <br className="hidden lg:inline-block" />
                        </h1>
                        <p className="mb-8 leading-relaxed">국내 여행지중 원하는 지역를 고르시고 일정 생성을 누르세요.</p>
                    </div>
                </div>
            </section>
            <div>{children}</div>
        </>
    );
}