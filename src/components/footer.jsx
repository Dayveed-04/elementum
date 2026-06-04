// import arrow from "../assets/icons/footerArrow.svg";
// import semiCircle from "../assets/icons/footerSemiCircle.svg";

// const companyLinks = ["Home", "Studio", "Service", "Blog"];
// const termsLinks = [
//   "Privacy Policy",
//   "Terms & Conditions",
//   "Explore",
//   "Accessiblity",
// ];
// const socialLinks = ["Instagram", "LinkedIn", "Youtube", "Twitter"];

// const Footer = () => {
//   return (
//     <footer className="w-full bg-[#d4edda]">
//       {/* Newsletter Section */}
//       <div className="relative px-6 md:px-16 py-20 overflow-hidden">
//         {/* Decorative squiggle - top left */}
//         <img
//           src={arrow}
//           alt=""
//           className="absolute top-0 left-1/2 -translate-x-1/2 w-24 pointer-events-none"
//         />
//         <img
//           src={arrow}
//           alt=""
//           className="absolute top-4 left-1/2 w-24 pointer-events-none"
//         />

//         {/* Purple blob - right */}
//         <img
//           src={semiCircle}
//           alt=""
//           className="absolute right-0 top-1/2 -translate-y-1/2 w-32 pointer-events-none"
//         />

//         {/* Content */}
//         <div className="relative text-center z-10">
//           <h2 className="font-gerbil font-normal text-4xl md:text-6xl leading-tight">
//             Subscribe to
//             <br />
//             our newsletter
//           </h2>

//           <p className="mt-4 text-gray-600 text-sm md:text-base">
//             To make your stay special and even more memorable
//           </p>

//           <button className="mt-8 bg-black text-white px-8 py-3 rounded-full text-sm font-medium hover:bg-gray-800 transition-colors duration-200">
//             Subscribe Now
//           </button>
//         </div>
//       </div>

//       {/* Divider */}
//       <div className="border-t border-gray-300 mx-6 md:mx-16" />

//       {/* Footer Links Section */}
//       <div className="px-6 md:px-16 py-16 grid grid-cols-2 md:grid-cols-4 gap-10">
//         {/* Company */}
//         <div>
//           <h4 className="font-gerbil text-base font-normal mb-6">Company</h4>
//           <ul className="flex flex-col gap-3">
//             {companyLinks.map((link) => (
//               <li key={link}>
//                 <a
//                   href="#"
//                   className="text-sm text-gray-600 hover:text-black transition-colors duration-200"
//                 >
//                   {link}
//                 </a>
//               </li>
//             ))}
//           </ul>
//         </div>

//         {/* Terms & Policies */}
//         <div>
//           <h4 className="font-gerbil text-base font-normal mb-6">
//             Terms & Policies
//           </h4>
//           <ul className="flex flex-col gap-3">
//             {termsLinks.map((link) => (
//               <li key={link}>
//                 <a
//                   href="#"
//                   className="text-sm text-gray-600 hover:text-black transition-colors duration-200"
//                 >
//                   {link}
//                 </a>
//               </li>
//             ))}
//           </ul>
//         </div>

//         {/* Follow Us */}
//         <div>
//           <h4 className="font-gerbil text-base font-normal mb-6">Follow Us</h4>
//           <ul className="flex flex-col gap-3">
//             {socialLinks.map((link) => (
//               <li key={link}>
//                 <a
//                   href="#"
//                   className="text-sm text-gray-600 hover:text-black transition-colors duration-200"
//                 >
//                   {link}
//                 </a>
//               </li>
//             ))}
//           </ul>
//         </div>

//         {/* Contact Info */}
//         <div>
//           <h4 className="font-gerbil text-base font-normal mb-6">
//             Terms & Policies
//           </h4>
//           <div className="flex flex-col gap-3 text-sm text-gray-600">
//             <p>
//               1498w Fluton ste, STE
//               <br />
//               2D Chicgo, IL 63867.
//             </p>
//             <p>(123) 456789000</p>
//             <p>info@elementum.com</p>
//           </div>
//         </div>
//       </div>

//       {/* Copyright */}
//       <div className="border-t border-gray-300 mx-6 md:mx-16" />
//       <div className="px-6 md:px-16 py-6 text-center">
//         <p className="text-sm text-gray-500">
//           ©2023 Elementum. All rights reserved
//         </p>
//       </div>
//     </footer>
//   );
// };

// export default Footer;

import arrow from "../assets/icons/footerArrow.svg";
import semiCircle from "../assets/icons/footerSemiCircle.svg";

const companyLinks = ["Home", "Studio", "Service", "Blog"];
const termsLinks = [
  "Privacy Policy",
  "Terms & Conditions",
  "Explore",
  "Accessiblity",
];
const socialLinks = ["Instagram", "LinkedIn", "Youtube", "Twitter"];

const Footer = () => {
  return (
    <footer className="w-full bg-[#d4edda]">

      {/* Newsletter Section */}
      <div className="relative px-6 md:px-16 py-20 overflow-hidden">

        {/* Arrows */}
        <img
          src={arrow}
          alt=""
          className="absolute top-0 left-1/2 -translate-x-1/2 w-16 md:w-24 pointer-events-none"
        />
        <img
          src={arrow}
          alt=""
          className="absolute top-4 left-1/2 w-16 md:w-24 pointer-events-none"
        />

        {/* Purple blob */}
        <img
          src={semiCircle}
          alt=""
          className="absolute right-0 top-1/2 -translate-y-1/2 w-20 md:w-32 pointer-events-none"
        />

        {/* Content */}
        <div className="relative text-center z-10">
          <h2 className="font-gerbil font-normal text-3xl sm:text-4xl md:text-6xl leading-tight">
            Subscribe to
            <br />
            our newsletter
          </h2>

          <p className="mt-4 text-gray-600 text-sm md:text-base max-w-xs md:max-w-none mx-auto">
            To make your stay special and even more memorable
          </p>

          <button className="mt-8 bg-black text-white px-8 py-3 rounded-full text-sm font-medium hover:bg-gray-800 transition-colors duration-200">
            Subscribe Now
          </button>
        </div>

      </div>

      {/* Divider */}
      <div className="border-t border-gray-300 mx-6 md:mx-16" />

      {/* Footer Links Section */}
      <div className="px-6 md:px-16 py-16 grid grid-cols-2 md:grid-cols-4 gap-10">

        {/* Company */}
        <div>
          <h4 className="font-gerbil text-base font-normal mb-6">Company</h4>
          <ul className="flex flex-col gap-3">
            {companyLinks.map((link) => (
              <li key={link}>
                
                <a  href="#"
                  className="text-sm text-gray-600 hover:text-black transition-colors duration-200"
                >
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Terms & Policies */}
        <div>
          <h4 className="font-gerbil text-base font-normal mb-6">
            Terms & Policies
          </h4>
          <ul className="flex flex-col gap-3">
            {termsLinks.map((link) => (
              <li key={link}>
                
                <a  href="#"
                  className="text-sm text-gray-600 hover:text-black transition-colors duration-200"
                >
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Follow Us */}
        <div>
          <h4 className="font-gerbil text-base font-normal mb-6">Follow Us</h4>
          <ul className="flex flex-col gap-3">
            {socialLinks.map((link) => (
              <li key={link}>
                
               <a   href="#"
                  className="text-sm text-gray-600 hover:text-black transition-colors duration-200"
                >
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="font-gerbil text-base font-normal mb-6">
            Terms & Policies
          </h4>
          <div className="flex flex-col gap-3 text-sm text-gray-600">
            <p>
              1498w Fluton ste, STE
              <br />
              2D Chicgo, IL 63867.
            </p>
            <p>(123) 456789000</p>
            <p>info@elementum.com</p>
          </div>
        </div>

      </div>

      {/* Copyright */}
      <div className="border-t border-gray-300 mx-6 md:mx-16" />
      <div className="px-6 md:px-16 py-6 text-center">
        <p className="text-sm text-gray-500">
          ©2023 Elementum. All rights reserved
        </p>
      </div>

    </footer>
  );
};

export default Footer;