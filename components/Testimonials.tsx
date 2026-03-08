"use client";
import React from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { testimonial } from "@/constants";
import Autoplay from "embla-carousel-autoplay";
import { div } from "motion/react-client";

const Testimonials = () => {
  return (
    <>
      <Carousel
        opts={{
          loop: true,
          align: "start",
        }}
        plugins={[
          Autoplay({
            delay: 3000,
            stopOnMouseEnter: true,
            stopOnInteraction: false,
          }),
        ]}
        data-aos="zoom-in"
        data-aos-delay="100"
      >
        <CarouselContent className="-ml-4">
          {testimonial.map((data) => (
            <CarouselItem
              key={data.id}
              className="pl-4 w-full md:basis-1/2 lg:basis-1/3"
            >
              <div className="p-1">
                <Card className="flex place-content-center h-full border-burntblue dark:border-darkblue">
                  <CardContent className="flex items-center justify-center p-2 w-full max-w-full">
                    {data.content}
                  </CardContent>
                  <CardFooter className="flex justify-end">
                    <p>{data.name}</p>
                  </CardFooter>
                </Card>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="absolute -left-3 top-1/2 -translate-y-1/2 z-10 text-fog bg-burntblue font-semibold" />
        <CarouselNext className="absolute -right-3 top-1/2 -translate-y-1/2 z-10 text-fog bg-burntblue font-semibold" />
      </Carousel>
    </>
  );
};

export default Testimonials;
