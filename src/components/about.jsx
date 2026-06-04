import aboutImg1 from "../assets/images/aboutimage1.svg";
import aboutImg2 from "../assets/images/aboutimage2.svg";
import thinkersUnderline from "../assets/icons/thinkers.svg";
import topSquare from "../assets/icons/square.svg";
import bottomTriangle from "../assets/icons/triangle.svg";
import wave from "../assets/icons/aboutwave.svg";

const About = () => {
  return (
    <section className="relative w-full bg-white overflow-hidden px-6 md:px-16 mb-5 py-20 md:-mt-10 lg:-mt-16 xl:-mt-20 2xl:-mt-24">
      {/* Pink gradient */}
      <div className="absolute top-1/8 right-1/3 w-[400px] h-[300px] bg-pink-100 rounded-full blur-3xl opacity-70 pointer-events-none" />

      {/* Top Half */}
      <div className="relative flex flex-col md:flex-row items-start justify-between gap-10">
        {/* Left - Text */}
        <div className="w-full md:max-w-sm">
          <h2 className="font-gerbil font-normal text-3xl md:text-4xl leading-snug">
            <span className="relative inline-block whitespace-nowrap">
              Tomorrow
              <img
                src={thinkersUnderline}
                alt=""
                className="absolute -bottom-2 left-0 w-full pointer-events-none"
              />
            </span>
            <span> should</span>
            <br />
            <span>be better than </span>
            <span className="bg-[#D7EEDD] px-3 py-1 rounded-full">today</span>
          </h2>

          <p className="mt-8 text-gray-500 text-sm leading-relaxed">
            We are a team of strategists, designers communicators, researchers.
            Togeather, we belive that progress only happens when you refuse to
            play things safe.
          </p>

          <button className="mt-6 flex items-center gap-2 text-sm font-medium hover:underline transition-all duration-200">
            Read more
            <span className="w-10 h-[1px] bg-black inline-block" />
            <span>→</span>
          </button>
        </div>

        {/* Right - Circular Image */}
        <div className="relative flex-shrink-0 self-start mx-auto md:mx-0">
          <img
            src={topSquare}
            alt=""
            className="absolute -top-4 right-0 w-20 pointer-events-none z-0"
          />
          <div className="relative w-52 h-52 sm:w-64 sm:h-64 md:w-80 md:h-80 rounded-full overflow-hidden shadow-lg z-10">
            <img
              src={aboutImg1}
              alt="about-1"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* Wave */}
      <div className="relative w-full mt-6 md:-mt-20 pointer-events-none overflow-hidden">
        <img src={wave} alt="" className="w-full md:w-2/3 ml-auto" />
      </div>

      {/* Bottom Half */}
      <div className="relative flex flex-col md:flex-row items-center justify-between gap-10 mt-6 md:-mt-24">
        {/* Left - Circular Image */}
        <div className="relative flex-shrink-0 mx-auto md:mx-0">
          {/* Top triangle */}
          <img
            src={bottomTriangle}
            alt=""
            className="absolute -top-10 left-14 w-22 pointer-events-none z-0"
          />

          {/* Circular image */}
          <div className="relative w-52 h-52 sm:w-64 sm:h-64 md:w-80 md:h-80 md:-right-12 rounded-full overflow-hidden shadow-lg z-10">
            <img
              src={aboutImg2}
              alt="about-2"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Bottom triangle */}
          <img
            src={bottomTriangle}
            alt=""
            className="absolute -bottom-2 -right-1 w-22 pointer-events-none z-20"
          />
        </div>

        {/* Right - Text */}
        <div className="w-full md:max-w-sm">
          <h2 className="font-gerbil font-normal text-3xl md:text-4xl leading-snug">
            <span className="bg-[#D7EEDD] px-3 py-1 rounded-full">See</span>
            <span> how we can help you </span>
            <span className="relative inline-block whitespace-nowrap">
              progress
              <img
                src={thinkersUnderline}
                alt=""
                className="absolute -bottom-2 left-0 w-full pointer-events-none"
              />
            </span>
          </h2>

          <p className="mt-8 text-gray-500 text-sm leading-relaxed">
            We add a layer of fearless insights and action that allows change
            makers to accelerate their progress in areas such as brand, design
            digital, comms and social research.
          </p>

          <button className="mt-6 flex items-center gap-2 text-sm font-medium hover:underline transition-all duration-200">
            Read more
            <span className="w-10 h-[1px] bg-black inline-block" />
            <span>→</span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default About;
