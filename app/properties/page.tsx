import Image from "next/image";
import Listings from "@/components/Listings";
import { categorybg, houselist } from "@/constants";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const Properties = () => {
  return (
    <section className="overflow-x-hidden">
      <div className="pt-[8vh] md:pt-[10vh] px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="py-8 flex flex-col justify-center items-center">
            <h1>Explore our properties</h1>
            <p>A Legacy of Exceptional Living</p>
          </div>

          {/* featured properties */}
          <div>
            <h2 data-aos="fade-up" className="mb-4">
              featured listings
            </h2>
            <Listings />
          </div>
        </div>
      </div>

      {/* property categories */}
      <div className="pt-10 lg:pt-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 data-aos="fade-up">property categories</h2>
          <div className="mt-8" style={categorybg}>
            <div className="w-full h-full py-10 bg-black/40 text-fog flex justify-center items-center">
              <ul className="space-y-4">
                <li data-aos="fade-down" data-aos-delay="100">
                  Luxury villas
                </li>
                <li data-aos="fade-down" data-aos-delay="150">
                  Modern apartments
                </li>
                <li data-aos="fade-down" data-aos-delay="200">
                  Waterfront homes
                </li>
                <li data-aos="fade-down" data-aos-delay="250">
                  Investment properties
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* all listings */}
      <div className="pt-10 lg:pt-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div>
            <h2>available listings</h2>
            <p>Discover premium properties currently on the market</p>
          </div>
          <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 py-6">
            {houselist.map((data) => (
              <Card
                key={data.id}
                className="h-full bg-light dark:bg-darkfont hover:bg-graylight dark:hover:bg-graydark shadow-lg shadow-graydark dark:shadow-none hover:text-ivory flex flex-col justify-center items-center py-3"
                data-aos="fade-left"
                data-aos-delay="200"
              >
                <CardContent className="flex flex-col gap-2 items-center">
                  <div className="relative h-48 w-full">
                    <Image
                      src={data.image}
                      alt="available houses"
                      fill
                      className="object-cover"
                    ></Image>
                  </div>
                  <h3 className="text-base text-viridian dark:text-graylight capitalize">
                    {data.title}
                  </h3>
                  <p>{data.description}</p>
                </CardContent>
                <CardFooter>
                  <p>{data.tag}</p>
                </CardFooter>
              </Card>
            ))}
          </div>
          <div>
            <p data-aos="fade-up">Can't find what you&apos;re looking for?</p>
            <Link href="/contact">
              <Button
                className="btn"
                data-aos="fade-right"
                data-aos-delay="100"
              >
                Book a consultation
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Properties;
