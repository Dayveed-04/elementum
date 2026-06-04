import waveImg from "../assets/icons/redWave.svg";
import serviceImg from "../assets/images/offerImage.png";

const services = [
  {
    description: "Office of multiple interest content",
    title: "Colaborative & partnership",
    image: null,
  },
  {
    description: "The hanger US Air force digital experimental",
    title: "We talk about our weight",
    image: null,
  },
  {
    description: "Delta faucet content, social, digital",
    title: "Piloting digital confidence",
    image: serviceImg,
  },
];

const Services = () => {
  return (
    <section className="relative w-full bg-white px-6 md:px-16 py-20">
      {/* Decorative red wave - top right */}
      <img
        src={waveImg}
        alt=""
        className="absolute top-0 right-0 w-1/2 md:w-1/3 pointer-events-none"
      />

      {/* Heading */}
      <div className="mb-16">
        <h2 className="font-gerbil font-normal text-2xl md:text-5xl leading-tight">
          <span>What we </span>
          <span className="bg-[#D7EEDD] px-3 py-1 rounded-full">can</span>
          <br />
          <span className="relative inline-block">
            offer you!
            <span className="absolute -bottom-1 left-0 w-full h-[3px] bg-yellow-400 rounded-full" />
          </span>
        </h2>
      </div>

      {/* Services List */}
      <div className="flex flex-col">
        {services.map((service, index) => (
          <div
            key={index}
            className="group relative flex items-center justify-between border-t border-gray-200 py-6 cursor-pointer hover:bg-gray-50 transition-colors duration-200 px-2"
          >
            {/* Left - small description */}
            <p className="text-gray-400 text-xs md:text-sm w-24 md:w-40 leading-snug flex-shrink-0">
              {service.description}
            </p>

            {/* Center - service title + optional image */}
            <div className="relative flex items-center justify-center flex-1 px-4">
              {service.image && (
                <img
                  src={service.image}
                  alt=""
                  className="absolute right-10 w-14 h-14 rounded-full object-cover z-0 left-[60%]"
                />
              )}
              <h3 className="font-gerbil font-normal text-sm md:text-2xl lg:text-3xl text-black text-center relative z-10">
                {service.title}
              </h3>
            </div>

            {/* Right - arrow */}
            <span className="text-xl md:text-2xl text-black group-hover:translate-x-2 transition-transform duration-200 flex-shrink-0">
              →
            </span>
          </div>
        ))}

        {/* Bottom border */}
        <div className="border-t border-gray-200" />
      </div>
    </section>
  );
};

export default Services;
