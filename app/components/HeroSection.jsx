"use client";
import React from "react";
import Image from "next/image";

// ✅ Image Imports
import heroMan from "/public/hero-man.png";
import logo from "/public/logo.png";
import trophy from "/public/trophy.png";
import bullet from "/public/bullet.png";
import students from "/public/students.png";
import rating from "/public/rating.png";
import partner from "/public/partner.png";
import silicon from "/public/silicon.png";

const HeroSection = () => {
  return (
    <div className="mx-auto max-w-[1280px] px-[16px] overflow-hidden">
      {/* Logo */}
      <div className="pt-6 pb-1">
        <Image
          src={logo}
          alt="AcePro Logo"
          width={148}
          height={32}
          className="object-contain"
          priority
        />
      </div>

      {/* Main Hero Section */}
      <section className="relative flex flex-col md:flex-row justify-between bg-white">
        {/* Left Section */}
        <div className="w-full md:w-1/2 flex flex-col justify-between pr-8 md:pt-10">
          <div className="space-y-5">
            <p className="text-brandBlue font-semibold text-[15px] leading-[100%] tracking-[0.02em] uppercase">
              Project Management Certification Course
            </p>

            <h1 className="text-brandDark font-bold text-[48px] leading-[48px]">
              Project Management <br /> Professional (PMI-PMP)
            </h1>

            <div className="flex items-center gap-2">
              <Image
                src={trophy}
                alt="trophy"
                width={18}
                height={18}
                className="object-contain"
              />
              <p className="text-brandRed font-medium text-[16px] tracking-[0.01em]">
                Pass PMP in 90 Days
              </p>
            </div>

            <ul className="space-y-1 pt-1">
              {[
                "Get a Globally Recognized PMP® Certification Accepted in Over 200 Countries",
                "Boost Your Career with 20–30% Higher Salaries as a PMP® Certified Professional",
                "Sharpen Your Skills with Domain-Wise Question Banks and Realistic Exam Simulators",
                "Enjoy Flexible Weekend Training Tailored for Busy Working Professionals",
              ].map((text, i) => (
                <li
                  key={i}
                  className="flex gap-3 items-start text-lightGray text-[16px] leading-[100%]"
                >
                  <Image
                    src={bullet}
                    alt="bullet"
                    width={14}
                    height={14}
                    className="mt-0.5 object-contain flex-shrink-0"
                  />
                  {text}
                </li>
              ))}
            </ul>

            {/* Students + Ratings */}
            <div className="flex items-center gap-2 pt-1">
              <Image
                src={students}
                alt="Students"
                width={132}
                height={53}
                className="object-contain"
              />
              <p className="text-[16px] font-semibold text-brandDark">
                5000+ Students
              </p>
              <Image
                src={rating}
                alt="rating"
                width={177}
                height={18}
                className="object-contain"
              />
            </div>

            {/* Partner Boxes */}
            <div className="flex flex-wrap gap-4 ">
              <div className="flex items-center gap-2 bg-[#FFF7E6] rounded-lg px-5 py-4 shadow-sm">
                <Image
                  src={partner}
                  alt="Partner Logo"
                  width={36}
                  height={36}
                  className="object-contain"
                />
                <p className="text-[14px] text-brandDark leading-[100%]">
                  Authorized Training Partner of <br />
                  Project Management Institute
                </p>
              </div>

              <div className="flex items-center gap-2 bg-[#FFF7E6] rounded-lg px-5 py-4 shadow-sm">
                <Image
                  src={silicon}
                  alt="Silicon India"
                  width={48}
                  height={48}
                  className="object-contain flex-shrink-0"
                />
                <p className="text-[14px] text-brandDark leading-[100%]">
                  Top 10 PMP Training <br />
                  Institutes in India - 2024
                </p>
              </div>
            </div>

            {/* Buttons */}
            <div className="flex flex-wrap gap-4 pt-6">
              <button className="bg-brandBlue text-white px-6 py-3 rounded-md font-semibold text-[16px] hover:bg-[#003b9b] transition">
                View Schedules
              </button>
              <button className="border border-brandBlue text-brandBlue px-6 py-3 rounded-md font-semibold text-[16px] hover:bg-brandBlue hover:text-white transition">
                Download Brochure
              </button>
            </div>
          </div>

          {/* Get Quote — stays inside left div bottom */}
          <div className="pt-6">
            <p className="text-[14px]">
              Want to train your team?{" "}
              <span className="text-[#028621] font-semibold cursor-pointer underline">
                Get Quote
              </span>
            </p>
          </div>
        </div>

        {/* Right Section - Image fills up full height of Left div */}
        <div className="w-full md:w-1/2 flex justify-end relative m-0 p-0">
          <Image
            src={heroMan}
            alt="Hero Man"
            width={709}
            height={626}
            className="object-contain w-full h-full"
            priority
          />
        </div>
      </section>
    </div>
  );
};

export default HeroSection;
