import Link from "next/link";

export default function Makeinfo({ children }) {
    return (
        <>
            <section className="text-gray-600 body-font">
                <div className="container px-16 py-20 mx-auto">
                    <div className="flex flex-col">
                        <div className="h-1 bg-gray-200 rounded overflow-hidden">
                            <div className="w-24 h-full bg-indigo-500"></div>
                        </div>
                        <div className="flex flex-wrap sm:flex-row flex-col py-6 mb-12">
                            <h1 className="sm:w-2/5 text-gray-900 font-medium title-font text-2xl mb-2 sm:mb-0">지역선택</h1>
                            <p className="sm:w-3/5 leading-relaxed text-base sm:pl-10 pl-0"></p>
                        </div>
                    </div>
                    <div className="flex flex-wrap sm:-m-4 -mx-4 -mb-10 -mt-4">
                        <div className="p-4 md:w-1/3 sm:mb-0 mb-6">
                            <Link href="/make/region/jeju">
                            <div className="rounded-lg h-64 overflow-hidden">
                                <img alt="content" className="object-cover object-center h-full w-full" src="/helper.jpg"/>
                            </div>
                            </Link>
                            <h2 className="text-xl font-medium title-font text-gray-900 mt-5">제주도</h2>
                            <p className="text-base leading-relaxed mt-2">섬 전체가 하나의 거대한 관광자원인 제주도.</p>
                        </div>
                        <div className="p-4 md:w-1/3 sm:mb-0 mb-6">
                            <div className="rounded-lg h-64 overflow-hidden">
                                <img alt="content" className="object-cover object-center h-full w-full" src="https://dummyimage.com/1204x504"/>
                            </div>
                            <h2 className="text-xl font-medium title-font text-gray-900 mt-5">여수</h2>
                            <p className="text-base leading-relaxed mt-2">국제 해양관광의 중심 전남 여수시.</p>
                        </div>
                        <div className="p-4 md:w-1/3 sm:mb-0 mb-6">
                            <div className="rounded-lg h-64 overflow-hidden">
                                <img alt="content" className="object-cover object-center h-full w-full" src="https://dummyimage.com/1205x505"/>
                            </div>
                            <h2 className="text-xl font-medium title-font text-gray-900 mt-5">전주</h2>
                            <p className="text-base leading-relaxed mt-2">한국의 멋이 살아있는 전주</p>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
