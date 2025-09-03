import HeroImage from "../assets/image1.svg";
import AppFeature from "../assets/phone.svg";
import Screanset from "../assets/set.svg";
import Manthreed from "../assets/man3d.svg";
import Beneoshop from "../assets/beneoshop.svg";
import Caspio from "../assets/caspio.svg";
import Hipergrid from "../assets/hipergrid.svg";
import Leotrippi from "../assets/leotrippi.svg";
import Righticon from "../assets/righticon.svg";
import Lefticon from "../assets/lefticon.svg";
import Pandaface from "../assets/pandaface.svg";



const Home = () => {
  return (
    <div className="w-full">
      {/* Hero Section */}
            <section className="bg-sky-100 py-16">
              <div className="container mx-auto grid md:grid-cols-3 gap-8 items-center px-6">
                <div>
                  <h1 className="text-4xl font-bold leading-snug">
                    Experienced <span className="text-blue-600">mobile</span> and{" "}
                    <span className="text-blue-600">web</span> applications and
                    website builders measuring.
                  </h1>
                  <p className="text-gray-600 mt-4">
                    KODEX TECHNOLOGY (PVT) LTD is a team of experienced mobile and web
                    applications and website builders measuring dozens of completed
                    projects. We build and develop mobile applications for several top
                    platforms, including Android & iOS.
                  </p>
                  <div className="flex gap-4 mt-6">
                    <button className="bg-blue-600 text-white px-6 py-3 rounded-lg shadow">
                      Contact us
                    </button>
                    <button className="border border-blue-600 text-blue-600 px-6 py-3 rounded-lg">
                      View more
                    </button>

                  </div>
                  <div className="absolute left-0 top-80">
                   <img src={Lefticon} alt="icon" className="w-10 h-90" />
                  </div>

                </div>
                <div className="flex justify-center gap-10 ">
                  
                  <div className="absolute right-40 top-40">
                  <img src={HeroImage} alt="Hero" className="w-90 h-90" />
                  </div>

                  <div className="absolute right-0 top-60">
                    <img src={Righticon} alt="icon" className="w-10 h-60 " />
                  </div>
                  
                </div>
              </div>
            </section>

            <section className="py-8 bg-white">
              <div className="container mx-auto grid md:grid-cols-4 gap-6">
                {[
                  { img: new URL("../assets/image7.svg", import.meta.url).href},
                  { img: new URL("../assets/seo.svg", import.meta.url).href},
                  { img: new URL("../assets/arvr.svg", import.meta.url).href},
                  { img: new URL("../assets/mobile.svg", import.meta.url).href},
                ].map((service, i) => (
                  <div
                    key={i}
                    className=""
                  >
                    <img
                      src={service.img}
                      className="mx-auto mb-2 w-60 h-15"
                    />
                    
                  </div>
                ))}
              </div>
            </section>
            <section>
                <div className="text-center px-6 mt-20">
                  <h2 className="text-2xl font-bold">
                    Lorem Ipsum is simply dummy
                    text of the printing.
                  </h2>
                  <p className="text-gray-600 mt-2">
                    Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's
                  </p>
                </div>
            </section>

            <section className="py-4 ">
              <div className="container mx-auto grid md:grid-cols-2 gap-12 items-center px-6">
                <div>
                  <div className="w-18 h-18 rounded-full bg- flex items-center justify-center p-4 mb-6 shadow-lg">
                    <img src={Pandaface} alt="Face" className="" />
                  </div>
                  <h2 className="text-2xl font-bold">
                    <span className="text-blue-600">Lorem Ipsum</span> is simply dummy
                    text of the printing.
                  </h2>
                  <p className="text-gray-600 mt-4">
                    KODEX TECHNOLOGY (PVT) LTD is a team of experienced mobile and web
                    applications and website builders measuring dozens of completed
                    projects.
                  </p>
                </div>
                <img src={AppFeature} alt="App" className="" />

              </div>
            </section>

      <section className="">
        <div className="container mx-auto grid md:grid-cols-2 gap-12 items-center px-6">
          <img src={Screanset} alt="Screens" className="w-96 mx-auto" />
          <div>
            <h2 className="text-2xl font-bold">
              <span className="text-blue-600">Lorem Ipsum</span> is simply dummy
              text of the printing.
            </h2>
            <p className="text-gray-600 mt-4">
              KODEX TECHNOLOGY (PVT) LTD is a team of experienced mobile and web
              applications and website builders measuring dozens of completed
              projects.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto grid md:grid-cols-2 gap-12 items-center px-6">
          <div>
            <h2 className="text-2xl font-bold">
              <span className="text-blue-600">Lorem Ipsum</span> is simply dummy
              text of the printing.
            </h2>
            <p className="text-gray-600 mt-4">
              KODEX TECHNOLOGY (PVT) LTD is a team of experienced mobile and web
              applications and website builders measuring dozens of completed
              projects.
            </p>
          </div>
          <img src={Manthreed} alt="Man" className="w-96 mx-auto"/>
        </div>
      </section>

      {/* Info Cards */}
      <section className="py-16 bg-gray-100">
        <div className="container mx-auto grid md:grid-cols-2 gap-8 px-6">
          <div className="bg-white p-8 rounded-xl shadow">
            <h3 className="font-bold text-lg">Lorem Ipsum is simply dummy text.</h3>
            <p className="text-gray-600 mt-2">
              KODEX TECHNOLOGY (PVT) LTD is a team of experienced mobile and web
              applications and website builders.
            </p>
            <button className="mt-4 px-6 py-2 border border-blue-600 text-blue-600 rounded-lg">
              View More
            </button>
          </div>
          <div className="bg-blue-600 text-white p-8 rounded-xl shadow">
            <h3 className="font-bold text-lg">Lorem Ipsum is simply dummy text.</h3>
            <p className="mt-2">
              KODEX TECHNOLOGY (PVT) LTD is a team of experienced mobile and web
              applications and website builders.
            </p>
            <button className="mt-4 px-6 py-2 bg-white text-blue-600 rounded-lg">
              View More
            </button>
          </div>
        </div>
      </section>

      {/* Partners */}
      <section className="py-12 text-center">
        <div className="w-full py-10 px-4">
      <div className=" rounded-lg p-6 max-w-6xl mx-auto text-center bg-white">
        <h3 className="text-lg font-semibold mb-6">You will be in good Company</h3>
        <div className="flex flex-wrap justify-center items-center gap-6">
          {/* Logo Items */}
        
        
         <img src={Beneoshop} alt="Logo" className="h-30 w-auto" />
         <img src={Caspio} alt="Logo" className="h-30 w-auto" />
         <img src={Hipergrid} alt="Logo" className="h-30 w-auto" />
         <img src={Leotrippi} alt="Logo" className="h-30 w-auto" />
         
        </div>
      </div>
    </div>

      </section>

      {/* Newsletter */}
      <section className="py-16 bg-blue-50 text-center px-6">
        <h3 className="text-xl font-bold mb-4">
          Lorem Ipsum is simply dummy text of the printing.
        </h3>
        <div className="flex justify-center max-w-lg mx-auto">
          <input
            type="email"
            placeholder="Enter your email"
            className="w-full p-3 rounded-l-lg border"
          />
          <button className="px-6 py-3 bg-black text-white rounded-r-lg">
            Subscribe
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-100 py-8 mt-12">
        <div className="container mx-auto grid md:grid-cols-3 gap-8 px-6 text-gray-600">
          <div>
            <h4 className="font-bold mb-2">LOGO</h4>
            <p>Lorem Ipsum is simply dummy text of the printing industry.</p>
          </div>
          <div>
            <h4 className="font-bold mb-2">About us</h4>
            <ul className="space-y-2">
              <li>Portfolio</li>
              <li>Careers</li>
              <li>Contact us</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-2">Contact us</h4>
            <p>Lorem Ipsum is simply dummy text.</p>
            <p>+998 88097 890</p>
          </div>
        </div>
        <div className="text-center text-sm text-gray-500 mt-8">
          Copyright © 2025 lorem | All rights reserved
        </div>
      </footer>
    </div>
  );
};

export default Home;
