"use client";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";

import studyPlanImage from "/public/90DaysStudyPlan.png"; // Proven 90 Days Study Plan
import questionsImage from "/public/1000PlusQuestions.png"; // 1000+ Premium Practice Questions
import mockTestsImage from "/public/MockTests.png"; // Mock Tests & Real Exam Simulator
import mentorSupportImage from "/public/LiveMentorSupport.png"; // Live Mentor Support & Doubt Solving
import studyKitImage from "/public/StudyKit.png"; // Exclusive PMI Student Study Kit

const features = [
  {
    img: studyPlanImage,
    title: "Proven 90 Days Study Plan",
  },
  {
    img: questionsImage,
    title: "1000+ Premium Practice Questions",
  },
  {
    img: mockTestsImage,
    title: "Mock Tests & Real Exam Simulator",
  },
  {
    img: mentorSupportImage,
    title: "Live Mentor Support & Doubt Solving",
  },
  {
    img: studyKitImage,
    title: "Exclusive PMI Student Study Kit",
  },
];

export default function PMPFeaturesSection() {
  return (
    <section className="bg-white py-16">
      <div className="max-w-7xl mx-auto px-6 text-center">
        {/* Section Heading */}
        <h2 className="text-2xl md:text-3xl font-semibold text-brandDark">
          Your Path to <span className="text-indigo-600">PMP® Success</span> – Structured,
          <br className="hidden md:block" /> Smart, Supported
        </h2>

        {/* Slider Navigation */}
        <div className="flex justify-end gap-3 mt-4 pr-4">
          <button className="p-2 bg-gray-100 rounded-full hover:bg-gray-200 transition">
            <ArrowLeft className="w-5 h-5 text-gray-600" />
          </button>
          <button className="p-2 bg-gray-100 rounded-full hover:bg-gray-200 transition">
            <ArrowRight className="w-5 h-5 text-gray-600" />
          </button>
        </div>

        {/* Features Grid */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {features.map((feature, idx) => (
            <div
              key={idx}
              className="rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-md transition-shadow bg-white"
            >
              <div className="relative w-full h-44 bg-gray-50">
                <Image
                  src={feature.img}
                  alt={feature.title}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="py-4 px-3">
                <p className="font-semibold text-[18px] leading-[100%] tracking-[0.01em] text-center text-brandDark">
                  {feature.title}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
