import { FaClock, FaFacebookF, FaInstagram } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import Image from "next/image";
import Form from "@/components/Form";
import { Card, CardContent } from "@/components/ui/card";
import FAQ from "@/components/FAQ";
import Link from "next/link";

const Contact = () => {
  return (
    <section className="overflow-x-hidden">
      <div className="pt-[8vh] md:pt-[10vh] px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="py-8 flex flex-col gap-2 justify-center items-center">
            <h1>contact us</h1>
            <h2>let's find your perfect property</h2>
            <p>
              Have a question, want to schedule a viewing, or ready to buy or
              sell? Our team is here to help.
            </p>
          </div>

          {/* contact form */}
          <div className="flex flex-col gap-4">
            <h2 data-aos="fade-right">contact form</h2>
            <Form />
          </div>
        </div>
      </div>

      <div className="py-10 px-4 sm:px-6 lg:px-8 flex justify-center items-center">
        <div
          className="flex flex-col gap-4 p-4 bg-burntblue/30 rounded-lg"
          data-aos="flip-left"
        >
          <h2>get in touch</h2>
          <p>
            We&apos;re here to answer your questions and help you take the next
            step with confidence.
          </p>
          <p>Phone: 0123 456 789</p>
          <p>Email: aureliaestates@mail.com</p>
          <p>Office: 123 Main street, City</p>
          <p>Hours: Mon-Fri 9AM - 6PM</p>
        </div>
      </div>

      {/* faq section */}
      <div className="pt-10 px-4 sm:px-6 lg:px-8" id="faq">
        <div className="max-w-7xl mx-auto">
          <h2 data-aos="fade-up">frequently asked questions</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            {/* faq */}
            <FAQ />

            {/* image */}
            <div className="order-1 lg:order-2">
              <Image
                src="/contact.webp"
                alt="old couple in a balcony"
                width={500}
                height={333}
                className="rounded-[50px] mx-auto"
                data-aos="zoom-in-left"
              ></Image>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
