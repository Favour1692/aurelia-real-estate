import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Stats from "@/components/Stats";
import { benefits, aboutcards, visionbg, overlay } from "@/constants";
import Testimonials from "@/components/Testimonials";
import { FaArrowRightLong } from "react-icons/fa6";
import Image from "next/image";
import Link from "next/link";
import Listings from "@/components/Listings";
import { RiDoubleQuotesR, RiDoubleQuotesL } from "react-icons/ri";

{
  /* <div className="flex gap-4">
              <FaClock className="text-xl md:text-2xl text-crimson" />
              <h3 className="">open early, close late</h3>
            </div> */
}

const Home = () => {
  return (
    <section className="overflow-x-hidden">
      {/* hero section */}
      <div className="w-full h-screen bg-[url('/landing.webp')] bg-cover bg-no-repeat bg-center">
        <div className="w-full h-full" style={overlay}>
          <div className="max-w-7xl mx-auto px-4 h-full flex flex-col gap-4 justify-center items-center text-fog text-center">
            <div>
              <h1 className="capitalize text-fog" data-aos="fade-up">
                aurelia estates
              </h1>
              <p
                className="italic text-lg"
                data-aos="fade-up"
                data-aos-delay="100"
              >
                where architecture meets legacy
              </p>
            </div>

            <p
              className="text-lg md:text-xl"
              data-aos="fade-up"
              data-aos-delay="200"
            >
              Curating the world&apos;s most exceptional residences for those
              who demand nothing ordinary.
            </p>

            <div className="flex gap-4 mt-2 mx-auto xl:mx-0 items-center">
              <Link href="/contact" className="hidden md:block">
                <Button
                  data-aos="fade-right"
                  data-aos-delay="300"
                  className="text-fog border border-crimson bg-crimson dark:bg-crimson hover:bg-fog dark:hover:bg-fog transition-all duration-500 text-semibold hover:text-charcoal py-4 capitalize"
                >
                  Book a private viewing
                </Button>
              </Link>
              <Link href="/properties">
                <Button
                  className="font-semibold bg-fog hover:bg-burntblue hover:text-fog text-charcoal py-4 transition-all duration-200"
                  data-aos="fade-left"
                  data-aos-delay="300"
                >
                  <span>Explore properties</span>
                  <FaArrowRightLong />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* featured listings */}
      <div className="pt-10 lg:pt-20 px-4 sm:px-6 lg:px-8">
        <Listings />
      </div>

      {/* about section */}
      <div className="pt-10 lg:pt-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            {/* text */}

            <div>
              <h2 data-aos="fade-up">Our Philosophy</h2>
              <h3 data-aos="fade-right" data-aos-delay="100">
                A Legacy Built on Precision and Discretion
              </h3>
            </div>

            <div className="flex flex-col gap-4">
              <p data-aos="fade-up" data-aos-delay="200">
                At Aurelia Estates, we believe exceptional properties deserve
                exceptional representation. Our approach is measured,
                meticulous, and deeply personal — ensuring every transaction
                reflects the significance of the home itself.
              </p>
              <p data-aos="fade-up" data-aos-delay="300">
                From architectural masterpieces to refined urban residences, we
                curate opportunities that transcend ordinary real estate.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* stats section */}
      <div className="pt-10 lg:pt-20 px-4 sm:px-6 lg:px-8">
        <Stats />
      </div>

      {/* vision and mision section */}
      <div className="mt-10 lg:mt-20" style={visionbg}>
        <div className="w-full h-full py-10 px-4 sm:px-6 lg:px-8 text-fog">
          <div className="w-[90%] sm:w-[80%] mx-auto">
            <div className="flex flex-col lg:flex-row gap-10 py-20">
              {aboutcards.map((data) => (
                <Card
                  key={data.id}
                  className="h-full text-fog flex flex-col justify-center items-center bg-charcoal/40 border-burntblue dark:border-darkblue rounded-xl"
                  data-aos="fade-left"
                  data-aos-delay="200"
                >
                  <CardContent className="flex flex-col gap-2 items-center">
                    <h3 className="text-fog">{data.title}</h3>
                    <p className="text-center">{data.text}</p>
                    <Link href="/about">
                      <Button className="btn">Learn more</Button>
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* expertise/features */}
      <div className="pt-10 lg:pt-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div>
            <h2 data-aos="fade-up">our expertise</h2>
            <h3
              className="capitalize"
              data-aos="fade-right"
              data-aos-delay="100"
            >
              Every extraordinary home deserves an equally exceptional strategy.
            </h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 py-4">
            {benefits.map((data) => (
              <Card
                key={data.id}
                className="h-full flex flex-col justify-center items-center border-burntblue dark:border-darkblue rounded-xl"
                data-aos="fade-up-left"
                data-aos-delay="200"
              >
                <CardContent className="flex flex-col gap-2 items-center">
                  <div className="text-2xl md:text-5xl text-crimson">
                    {data.icon}
                  </div>
                  <h3 className="text-base">{data.title}</h3>
                  <p className="text-center">{data.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* our offer */}
      <div className="pt-10 lg:pt-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 items-center">
            {/* image */}
            <div className="relative w-full h-[50vh]">
              <Image
                src="/expertise.webp"
                alt="a group of buildings"
                fill
                className="object-cover"
                data-aos="zoom-in-right"
              ></Image>
            </div>

            {/* text */}
            <div className="flex flex-col justify-center gap-4 p-8 bg-charcoal/30 dark:bg-[#DDE1E3]/10 w-full h-full">
              <div className="space-y-4">
                <p data-aos="fade-up" data-aos-delay="100">
                  The Aurelia Experience — Elevated and Personal
                </p>
                <ul className="pl-4 list-disc list-outside marker:text-burntblue">
                  <li data-aos="fade-right" data-aos-delay="150">
                    Luxury Residential Sales
                  </li>
                  <li data-aos="fade-right" data-aos-delay="200">
                    Premium Rental Properties
                  </li>
                  <li data-aos="fade-right" data-aos-delay="250">
                    Property Valuation & Market Analysis
                  </li>
                  <li data-aos="fade-right" data-aos-delay="300">
                    Investment Advisory Services
                  </li>
                  <li data-aos="fade-right" data-aos-delay="350">
                    Personalized Property Search
                  </li>
                  <li data-aos="fade-right" data-aos-delay="400">
                    Professional Property Marketing
                  </li>
                  <li data-aos="fade-right" data-aos-delay="450">
                    Negotiation & Closing Support
                  </li>
                  <li data-aos="fade-right" data-aos-delay="500">
                    End-to-End Transaction Management
                  </li>
                </ul>
                <Link href="/about" className="text-left">
                  <Button
                    variant="outline"
                    className="btn uppercase font-semibold mx-auto"
                    data-aos="fade-up"
                    data-aos-delay="200"
                  >
                    Learn more
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* testimonials section */}
      <div className="pt-10 lg:pt-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 data-aos="fade-up">Our happy clients</h2>
          <div
            className="flex gap-4"
            data-aos="fade-right"
            data-aos-delay="100"
          >
            <RiDoubleQuotesL className="text-4xl md:text-5xl text-crimson" />
            <RiDoubleQuotesR className="text-4xl md:text-5xl text-crimson" />
          </div>
          <Testimonials />
        </div>
      </div>

      {/* newsletter */}
      <div className="pt-10 lg:pt-20 pb-4 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="capitalize" data-aos="fade-up">
            Stay updated on latest property
          </h2>
          <p data-aos="fade-up" data-aos-delay="100">
            Subscribe to receive discreet updates on newly available residences,
            off-market opportunities, and market insights reserved for our
            private clients.
          </p>
          <div className="flex py-4" data-aos="fade-right" data-aos-delay="200">
            <input
              type="email"
              placeholder="enter your email"
              id="email"
              autoComplete="true"
              className="w-[40%] p-2 text-crimson border border-burntblue dark:border-darkblue"
            />
            <button type="submit" className="py-2 px-3 btn">
              Submit
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

// bg-[url(&apos;/shattered-dark.png')] dark:bg-[url(/shattered.png)] bg-repeat

export default Home;
