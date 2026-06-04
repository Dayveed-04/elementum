

import t1 from "../assets/images/testimonialImage1.png";
import t2 from "../assets/images/testimonialImage2.svg";
import t3 from "../assets/images/testimonialImage3.svg";
import t4 from "../assets/images/testimonialImage4.png";
import t5 from "../assets/images/testimonialImage5.svg";
import t6 from "../assets/images/testimonialImage6.svg";
import t7 from "../assets/images/testimonialImage7.svg";
import t8 from "../assets/images/testimonialImage8.png";
import openQuote from "../assets/icons/openQuote.png";
import closeQuote from "../assets/icons/closeQuote.png";

const Testimonials = () => {
  return (
    <section className="relative w-full bg-white px-6 md:px-16 py-10 overflow-hidden">
      {/* Heading */}
      <div className="text-center mb-6">
        <h2 className="font-gerbil font-normal text-2xl md:text-3xl leading-tight">
          <span className="bg-[#D7EEDD] px-3 py-1 rounded-full">What</span>
          <span> our customer</span>
          <br />
          <span>says </span>
          <span className="relative inline-block">
            About Us
            <span className="absolute -bottom-1 left-0 w-full h-[3px] bg-yellow-400 rounded-full" />
          </span>
        </h2>
      </div>

      {/* Mobile layout */}
      <div className="flex flex-col items-center gap-6 md:hidden">
        {/* Quote Card */}
        <div className="relative bg-gray-50 rounded-3xl px-8 py-10 w-full shadow-sm">
          <img
            src={openQuote}
            alt=""
            className="absolute -top-2 left-4 w-8 pointer-events-none"
          />
          <p className="text-gray-600 text-sm leading-relaxed text-center mt-4">
            Elementum delivered the site with in the timeline as they requested.
            In the end, the client found a 50% increase in traffic with in days
            since its launch. They also had an impressive ability to use
            technologies that the company hasn't used, which have also proved to
            be easy to use and reliable
          </p>
          <img
            src={closeQuote}
            alt=""
            className="absolute bottom-4 right-4 w-8 pointer-events-none"
          />
        </div>

        {/* Avatars grid on mobile */}
        <div className="grid grid-cols-4 gap-3 w-full place-items-center">
          <div className="w-12 h-12 rounded-full overflow-hidden shadow-md">
            <img src={t1} alt="t1" className="w-full h-full object-cover" />
          </div>
          <div className="w-12 h-12 rounded-full overflow-hidden shadow-md">
            <img src={t2} alt="t2" className="w-full h-full object-cover" />
          </div>
          <div className="w-12 h-12 rounded-full overflow-hidden shadow-md">
            <img src={t3} alt="t3" className="w-full h-full object-cover" />
          </div>
          <div className="w-12 h-12 rounded-full overflow-hidden shadow-md">
            <img src={t4} alt="t4" className="w-full h-full object-cover" />
          </div>
          <div className="w-12 h-12 rounded-full overflow-hidden shadow-md">
            <img src={t5} alt="t5" className="w-full h-full object-cover" />
          </div>
          <div className="w-12 h-12 rounded-full overflow-hidden shadow-md">
            <img src={t6} alt="t6" className="w-full h-full object-cover" />
          </div>
          <div className="w-12 h-12 rounded-full overflow-hidden shadow-md">
            <img src={t7} alt="t7" className="w-full h-full object-cover" />
          </div>
          <div className="w-12 h-12 rounded-full overflow-hidden shadow-md">
            <img src={t8} alt="t8" className="w-full h-full object-cover" />
          </div>
        </div>
      </div>

      {/* Tablet + Desktop layout */}
      <div className="hidden md:relative md:flex items-center justify-center min-h-[500px]">
        {/* Left avatars */}
        <div className="absolute left-0 top-0 bottom-0 flex flex-col justify-around items-start pl-2">
          <div className="w-10 h-10 md:w-12 md:h-12 rounded-full overflow-hidden shadow-md ml-4 md:ml-8">
            <img src={t1} alt="t1" className="w-full h-full object-cover" />
          </div>
          <div className="w-8 h-8 md:w-10 md:h-10 rounded-full overflow-hidden shadow-md ml-2">
            <img src={t2} alt="t2" className="w-full h-full object-cover" />
          </div>
          <div className="w-16 h-16 md:w-24 md:h-24 rounded-full overflow-hidden shadow-md ml-4 md:ml-6">
            <img src={t3} alt="t3" className="w-full h-full object-cover" />
          </div>
          <div className="w-10 h-10 md:w-12 md:h-12 rounded-full overflow-hidden shadow-md ml-0">
            <img src={t4} alt="t4" className="w-full h-full object-cover" />
          </div>
        </div>

        {/* Right avatars */}
        <div className="absolute right-0 top-0 bottom-0 flex flex-col justify-around items-end pr-2">
          <div className="w-14 h-14 md:w-16 md:h-16 rounded-full overflow-hidden shadow-md">
            <img src={t5} alt="t5" className="w-full h-full object-cover" />
          </div>
          <div className="w-8 h-8 md:w-10 md:h-10 rounded-full overflow-hidden shadow-md mr-16 md:mr-24">
            <img src={t6} alt="t6" className="w-full h-full object-cover" />
          </div>
          <div className="w-10 h-10 md:w-12 md:h-12 rounded-full overflow-hidden shadow-md mr-10 md:mr-16">
            <img src={t7} alt="t7" className="w-full h-full object-cover" />
          </div>
          <div className="relative">
            <div className="w-20 h-20 md:w-28 md:h-28 rounded-full overflow-hidden shadow-md">
              <img src={t8} alt="t8" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>

        {/* Quote Card */}
        <div className="relative bg-gray-50 rounded-3xl px-6 md:px-10 py-12 w-[55%] md:max-w-lg mx-auto shadow-sm z-10">
          <img
            src={openQuote}
            alt=""
            className="absolute -top-2 left-6 w-8 md:w-10 pointer-events-none"
          />
          <p className="text-gray-600 text-sm md:text-base leading-relaxed text-center mt-4">
            Elementum delivered the site with in the timeline as they requested.
            In the end, the client found a 50% increase in traffic with in days
            since its launch. They also had an impressive ability to use
            technologies that the company hasn't used, which have also proved to
            be easy to use and reliable
          </p>
          <img
            src={closeQuote}
            alt=""
            className="absolute bottom-4 right-6 w-8 md:w-10 pointer-events-none"
          />
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
