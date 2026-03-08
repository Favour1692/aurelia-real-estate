import Image from "next/image";
import Stats from "@/components/Stats";
import { Card, CardContent } from "@/components/ui/card";
import { realtorscard } from "@/constants";
import Testimonials from "@/components/Testimonials";

const About = () => {
  return (
    <section className="overflow-x-hidden">
      {/* our story */}
      <div className="pt-[8vh] md:pt-[10vh] px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="py-8 flex flex-col justify-center items-center">
            <h1>about us</h1>
            <p>A Legacy of Exceptional Living</p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* title */}
            <div
              className="flex flex-col gap-4 items-start"
              data-aos="fade-right"
            >
              <div>
                <h2 data-aos="fade-up">our story</h2>
                <h3 data-aos="fade-right" data-aos-delay="100">
                  connecting people to extraordinary homes
                </h3>
              </div>
            </div>
            {/* text */}
            <div className="space-y-4">
              <p data-aos="fade-up" data-aos-delay="200">
                Aurelia was founded on a simple belief: exceptional homes
                deserve exceptional representation. What began as a vision to
                redefine the real estate experience has grown into a trusted
                name in luxury property, built on integrity, discretion, and
                refined expertise.
              </p>
              <p data-aos="fade-up" data-aos-delay="300">
                We understand that real estate is more than a transaction —
                it&apos;s a milestone. Whether buying, selling, or investing,
                our approach is personal and strategic, combining deep market
                insight with a commitment to seamless service. Every client
                relationship is handled with care, professionalism, and
                attention to detail.
              </p>
            </div>
          </div>
          {/* image */}
          <div className="relative w-full h-[40vh] my-8">
            <Image
              src="/story.webp"
              alt="a beautiful house"
              fill
              className="rounded-2xl object-cover"
              data-aos="zoom-in-left"
            ></Image>
          </div>
        </div>
      </div>

      {/* our mission */}
      <div className="pt-10 lg:pt-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            {/* image */}
            <div className="relative w-full h-full order-2 lg:order-1">
              <Image
                src="/mission.webp"
                alt="a house model on a hand"
                fill
                className="rounded-2xl object-cover"
                data-aos="zoom-in-left"
              ></Image>
            </div>

            {/* text */}
            <div
              className="flex flex-col gap-4 items-start order-1 lg:order-2"
              data-aos="fade-right"
            >
              <div>
                <h2 data-aos="fade-up" data-aos-delay="200">
                  our mission
                </h2>
                <p data-aos="fade-up" data-aos-delay="400">
                  Our mission is to deliver exceptional real estate services
                  through personalized guidance, strategic market expertise, and
                  unwavering commitment to our clients &apos;goals. We approach
                  every transaction with discretion, precision, and care. <br />{" "}
                  At Aurelia, we are dedicated to building lasting relationships
                  and creating meaningful outcomes — ensuring each client feels
                  confident, informed, and supported from beginning to end.
                </p>
              </div>
              <div>
                <h2 data-aos="fade-up" data-aos-delay="200">
                  our vision
                </h2>
                <p data-aos="fade-up" data-aos-delay="400">
                  Our vision is to become a trusted leader in luxury real
                  estate, recognized for excellence, integrity, and refined
                  service. We aspire to set a new standard in how premium
                  properties are represented and experienced. <br /> By
                  combining innovation with timeless professionalism, we aim to
                  shape a real estate journey that is seamless, transparent, and
                  truly client-centered — where every detail reflects
                  distinction.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* our team */}
      <div className="pt-10 lg:pt-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* text */}
          <div
            className="flex flex-col gap-4 items-start order-1 lg:order-2"
            data-aos="fade-right"
          >
            <h2 data-aos="fade-up" data-aos-delay="200">
              meet our realtors
            </h2>
            <p data-aos="fade-up" data-aos-delay="300">
              Our team of dedicated professionals brings expertise, discretion,
              and a deep understanding of the luxury property market. Each
              advisor is committed to delivering a seamless and personalized
              experience.
            </p>
            <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 py-6">
              {realtorscard.map((data) => (
                <Card
                  key={data.id}
                  className=""
                  data-aos="fade-down-left"
                  data-aos-delay="200"
                >
                  <CardContent className="flex flex-col gap-2 items-center text-center">
                    <div className="relative h-48 w-full">
                      <Image
                        src={data.image}
                        alt="realtor"
                        fill
                        className="object-cover"
                      ></Image>
                    </div>
                    <p>{data.title}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* stats section */}
      <div className="pt-10 lg:pt-20 px-4 sm:px-6 lg:px-8">
        <h2>our performance stats</h2>
        <Stats />
      </div>

      {/* testimonials section */}
      <div className="pt-10 lg:pt-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2>Testimonials</h2>
          <Testimonials />
        </div>
      </div>
    </section>
  );
};

export default About;
