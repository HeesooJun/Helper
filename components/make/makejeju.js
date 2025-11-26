import Tab from "../Seo";

export default function Makejeju() {
  return (
    <section className="text-gray-600 body-font overflow-hidden">
      <div className="container px-5 py-24 mx-auto">
        <div className="lg:w-4/5 mx-auto flex flex-wrap">
          <img
            alt="ecommerce"
            className="lg:w-1/2 w-full lg:h-auto h-64 object-cover object-center rounded"
            src="https://dummyimage.com/400x400"
          />
          <div className="lg:w-1/2 w-full lg:pl-10 lg:py-6 mt-6 lg:mt-0">
            <h2 className="text-sm title-font text-gray-500 tracking-widest">
              1일차
            </h2>
            <h1 className="text-gray-900 text-3xl title-font font-medium mb-1">
              성산일출봉
            </h1>
            <p className="leading-relaxed">일단 api 결과 출력 목표</p>
            <h2 className="text-sm mt-10 title-font text-gray-500 tracking-widest">
              2일차
            </h2>
            <h1 className="text-gray-900 text-3xl title-font font-medium mb-1">
              성산일출봉
            </h1>
            <p className="leading-relaxed"></p>
          </div>
          
        </div>
      </div>
    </section>
  );
}
