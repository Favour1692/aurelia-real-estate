"use client";
import React from "react";
import Image from "next/image";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import Autoplay from "embla-carousel-autoplay";
import { properties } from "@/constants";

const Listings = () => {
  return (
    <div>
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
          {properties.map((data) => (
            <CarouselItem
              key={data.id}
              className="pl-4 w-full md:basis-1/2 lg:basis-1/3"
            >
              <div className="p-1">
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
                        alt="featured houses"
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
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="absolute -left-3 top-1/2 -translate-y-1/2 z-10 text-fog bg-burntblue font-semibold" />
        <CarouselNext className="absolute -right-3 top-1/2 -translate-y-1/2 z-10 text-fog bg-burntblue font-semibold" />
      </Carousel>
    </div>
  );
};

export default Listings;
