"use client";

import React from "react";
import CountUp from "react-countup";
import { statcard, statbg } from "@/constants";

const Stats = () => {
  return (
    <div
      className="max-w-7xl mx-auto h-auto flex justify-center items-center p-8 lg:h-[50vh]"
      style={statbg}
    >
      <div className="p-6 h-fit bg-charcoal/70 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 ">
        {statcard.map((data) => (
          <div
            key={data.id}
            className="flex flex-col justify-center items-center bg-transparent"
            data-aos="zoom-in"
            data-aos-delay="100"
          >
            <div className="flex gap-2 justify-center items-center">
              <div className="text-3xl lg:text-5xl text-burntblue dark:text-darkblue">
                {data.icon}
              </div>
              <div className="flex flex-col">
                <CountUp
                  end={data.end}
                  duration={4}
                  delay={data.delay}
                  enableScrollSpy
                  scrollSpyDelay={100}
                  suffix={data.span}
                  className="text-4xl lg:text-5xl text-fog"
                />
                <h3 className="text-fog">{data.text}</h3>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Stats;
