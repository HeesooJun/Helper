import "react-date-range/dist/styles.css"; // main style file
import "react-date-range/dist/theme/default.css"; // theme css file
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { useState } from "react";
import { DateRange } from "react-date-range";
import Tab from "@/components/Seo";
import Link from "next/link";
import Select from "react-select";
import Slider from "react-slick";


export default function jeju() {
  //slide
  const images = [
    "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/12/72/89/8a/20180323-125613-largejpg.jpg?w=300&h=300&s=1",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRGVde_Z4SxOFAN23TjMJyf2bOJUcDUZRhEYg&usqp=CAU",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTFuV704pLwOItcB1il9SUh5Jn3OdL5y4SlTg&usqp=CAU",
    ];

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
  };

  //date
  const [dateRange, setDateRange] = useState([
    {
      startDate: new Date(),
      endDate: new Date(),
      key: "selection",
    },
  ]);

  const handleSelect = (ranges) => {
    setDateRange([ranges.selection]);
    console.log("Selected Range:", ranges.selection);
  };

  //destination
  const [selectedDestinations, setSelectedDestinations] = useState([]);

  const destinationOptions = [
    { value: "Seongsan Sunrise Peak", label: "성산일출봉" },
    { value: "Udo", label: "우도" },
    { value: "Manjang Cave", label: "만장굴" },
    // Add more options here as needed
  ];

  const handleDestinationSelect = (selectedOptions) => {
    setSelectedDestinations(selectedOptions);
  };

  return (
    <section className="text-gray-600 body-font">
      <div className="container px-16 py-20 mx-auto">
        <div className="flex flex-col">
          <div className="h-1 bg-gray-200 rounded overflow-hidden">
            <div className="w-40 h-full bg-indigo-500"></div>
          </div>
          <div className="flex flex-wrap sm:flex-row flex-col py-6 mb-12">
            <h1 className="sm:w-2/5 text-gray-900 font-medium title-font text-2xl mb-2 sm:mb-0">
              세부 사항 선택
            </h1>
            <p className="sm:w-3/5 leading-relaxed text-base sm:pl-10 pl-0"></p>
          </div>
        </div>
        <div className="flex flex-wrap -m-4">
          <div className="p-4 lg:w-1/3">
            <div className="h-full bg-gray-100 bg-opacity-75 px-8 pb-14  rounded-lg overflow-hidden text-center relative">
              <div>
                <div className="h-full bg-gray-100 bg-opacity-75 px-8 pt-16 pb-4 rounded-lg overflow-hidden text-center relative">
                  <h2 className="tracking-widest text-xs title-font font-medium text-gray-400 mb-1">
                    제주
                  </h2>
                  <h1 className="title-font sm:text-2xl text-xl font-medium text-gray-900">
                    일정 선택
                  </h1>
                </div>
                <Tab title="Make"></Tab>
                <DateRange ranges={dateRange} onChange={handleSelect} />
              </div>
            </div>
          </div>
          <div className="p-4 lg:w-1/3">
            <div className="h-full bg-gray-100 bg-opacity-75 px-8 pb-14 rounded-lg overflow-hidden text-center relative">
              <h2 className="tracking-widest text-xs title-font font-medium text-gray-400 mb-1 pt-16">
                목적지
              </h2>
              <h1 className="title-font sm:text-2xl text-xl font-medium text-gray-900">
                가고 싶은 장소가 있으신가요?
              </h1>
              <Select
                className="pt-8"
                options={destinationOptions}
                isMulti
                value={selectedDestinations}
                onChange={handleDestinationSelect}
              />
            </div>
          </div>
          <div className="p-4 lg:w-1/3">
            <div className="h-full bg-gray-100 bg-opacity-75 px-8 pb-14 rounded-lg overflow-hidden text-center relative">
              <h2 className="tracking-widest text-xs title-font font-medium text-gray-400 mb-1 pt-16">
                Destination images
              </h2>
              <Slider className="pt-8" {...settings}>
                {images.map((image) => (
                  <img
                    src={image}
                    alt="Destination"
                    key={image}
                    style={{ width: "300px", height: "200px" }} // set fixed width and height
                  />
                ))}
              </Slider>
            </div>
          </div>
        </div>
      </div>
      <div className="flex items-center justify-center pb-16">
        <Link
          href={{
            pathname: "/make/region/jejurecommend",
            query: {
              dateRange: JSON.stringify(dateRange),
              destinations: JSON.stringify(selectedDestinations),
            },
          }}
        >
          <button className="inline-flex text-white bg-indigo-600 py-4 px-6 focus:outline-none hover:bg-indigo-500 font-semibold rounded text-1xl">
            Make
          </button>
        </Link>
      </div>
    </section>
  );
}
