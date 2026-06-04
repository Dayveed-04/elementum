
import avatar1 from "../assets/images/heroImage1.svg";
import avatar2 from "../assets/images/heroImage2.png";
import avatar3 from "../assets/images/heroImage3.svg";
import avatar4 from "../assets/images/heroImage4.png";
import avatar5 from "../assets/images/heroImage5.png";
import avatar6 from "../assets/images/heroImage6.svg";
import avatar7 from "../assets/images/heroImage7.png";
import avatar8 from "../assets/images/heroImage8.svg";
import thinkersUnderline from "../assets/icons/thinkers.svg";
import leftDecor1 from "../assets/icons/herozig1.svg";
import leftDecor2 from "../assets/icons/herozig2.svg";
import rightDecor from "../assets/icons/heroSemiCircle.svg";

const avatars = [
  {
    src: avatar1,
    size: "w-10 h-10 md:w-26 md:h-26",
    position: "self-end mb-0 -mr-3 md:-mr-5",
  },
  {
    src: avatar2,
    size: "w-12 h-12 md:w-26 md:h-26",
    position: "self-end mb-0 z-10",
  },
  {
    src: avatar3,
    size: "w-14 h-14 md:w-28 md:h-28",
    position: "self-end mb-6 md:mb-25",
  },
  {
    src: avatar4,
    size: "w-14 h-14 md:w-26 md:h-26",
    position: "self-end mb-8 md:mb-6 -ml-4 md:-ml-10",
  },
  {
    src: avatar5,
    size: "w-16 h-16 md:w-34 md:h-34",
    position: "self-end mb-10 md:mb-16",
  },
  {
    src: avatar6,
    size: "w-14 h-14 md:w-26 md:h-26",
    position: "self-end mb-8 -ml-4 md:-ml-10",
  },
  {
    src: avatar7,
    size: "w-14 h-14 md:w-28 md:h-28",
    position: "self-end mb-6 md:mb-25",
  },
  {
    src: avatar8,
    size: "w-12 h-12 md:w-26 md:h-26",
    position: "self-end mb-0",
  },
];

const Hero = () => {
  return (
    <section className="relative w-full bg-white overflow-hidden px-6 md:px-16 pt-10 pb-10">
      {/* Left decorative - hidden on mobile */}
      <img
        src={leftDecor1}
        alt=""
        className="hidden md:block absolute -left-2 top-[30%] w-10 md:w-14 pointer-events-none"
      />
      <img
        src={leftDecor2}
        alt=""
        className="hidden md:block absolute left-12 top-[32%] w-10 md:w-14 pointer-events-none"
      />

      {/* Right decorative - hidden on mobile */}
      <img
        src={rightDecor}
        alt=""
        className="hidden md:block absolute right-12 top-[23%] w-10 md:w-14 pointer-events-none"
      />

      {/* Headline */}
      <div className="text-center mt-10">
        <h1 className="font-gerbil font-normal text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-tight">
          {/* Line 1 */}
          <span>The </span>
          <span className="relative inline-block">
            thinkers
            <img
              src={thinkersUnderline}
              alt=""
              className="absolute -bottom-3 left-0 w-full pointer-events-none"
            />
          </span>
          <span> and</span>

          <br />

          {/* Line 2 */}
          <span>doers were ch</span>
          <span className="bg-[#FFC2EA] px-2 rounded-lg">anging</span>

          <br />

          {/* Line 3 */}
          <span>the </span>
          <span className="bg-[#D7EEDD] px-3 py-1 rounded-full">status</span>
          <span> Quo with</span>
        </h1>

        {/* Subtext */}
        <p className="mt-8 text-black mx-auto text-sm md:text-base leading-relaxed text-center max-w-lg">
          We are a team of strategists, designers communicators, researchers.
          Togeather, we belive that progress only happens when you refuse to
          play things safe.
        </p>
      </div>

      {/* Avatars - arc layout */}
      <div className="mt-10 flex items-end justify-center gap-1 md:gap-2 overflow-visible">
        {avatars.map((avatar, index) => (
          <div
            key={index}
            className={`${avatar.size} ${avatar.position} rounded-full overflow-hidden border-2 border-white shadow-md flex-shrink-0`}
          >
            <img
              src={avatar.src}
              alt={`avatar-${index + 1}`}
              className="w-full h-full object-cover"
            />
          </div>
        ))}
      </div>
    </section>
  );
};

export default Hero;
