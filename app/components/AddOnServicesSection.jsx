"use client";
import Image from "next/image";
import { FileText } from "lucide-react";

import courseImage from "/public/CourseExamPrep.png";
import questionBankImage from "/public/QuestionBank.png";
import reviewServiceImage from "/public/ApplicationReview.png";

const services = [
  {
    id: 1,
    img: courseImage,
    tags: ["Live Classes", "Instructor Led Sessions"],
    title: "PMP Professional Course Project Management Exam Prep",
    desc: "Lorem ipsum dolor sit amet consectetur. Auge sed odio augue urna nisl fusce. Nibh pretium consectetur...",
    points: [
      "Lorem ipsum dolor sit amet consectetur augue",
      "Lorem ipsum dolor sit amet consectetur augue",
      "Lorem ipsum dolor sit amet consectetur augue",
    ],
    button: "View Schedule",
    buttonColor: "bg-brandBlue text-white hover:bg-brandBlue",
  },
  {
    id: 2,
    img: questionBankImage,
    tags: ["Offers", "Mock Exam"],
    title: "PMI-PMP Question Bank",
    desc: "Lorem ipsum dolor sit amet consectetur. Auge sed odio augue urna nisl fusce. Nibh pretium consectetur...",
    points: [
      "Lorem ipsum dolor sit amet consectetur augue",
      "Lorem ipsum dolor sit amet consectetur augue",
      "Lorem ipsum dolor sit amet consectetur augue",
    ],
    price: "₹3,500",
    oldPrice: "₹7,000",
    offerText: "Offer Ends Soon",
    button: "Buy Course",
  },
  {
    id: 3,
    img: reviewServiceImage,
    tags: ["Offers", "Expert Guidance"],
    title: "PMI-PMP Application Review Service",
    desc: "Lorem ipsum dolor sit amet consectetur. Auge sed odio augue urna nisl fusce. Nibh pretium consectetur...",
    points: [
      "Lorem ipsum dolor sit amet consectetur augue",
      "Lorem ipsum dolor sit amet consectetur augue",
      "Lorem ipsum dolor sit amet consectetur augue",
    ],
    price: "₹3,500",
    oldPrice: "₹7,000",
    offerText: "Offer Ends Soon",
    button: "Buy Course",
  },
];

export default function AddOnServicesSection() {
  return (
    <section className="bg-white py-16">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-2xl md:text-3xl font-semibold text-[#1E1E1E] mb-10">
          Add-on <span className="text-brandBlue">Services</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service) => (
            <div
              key={service.id}
              className="group bg-white rounded-2xl overflow-hidden shadow-md border border-gray-100 hover:shadow-lg transition-all flex flex-col justify-between"
            >
              {/* Image */}
              <div className="relative w-full h-52 overflow-hidden">
                <Image
                  src={service.img}
                  alt={service.title}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>

              {/* Content */}
              <div className="flex flex-col flex-grow justify-between p-6 pb-0 text-left">
                <div>
                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-3">
                    {service.tags.map((tag, index) => (
                      <span
                        key={index}
                        className={`text-[12px] font-medium px-3 py-1 rounded-full ${
                          tag === "Live Classes"
                            ? "bg-[#E6F0FF] text-brandBlue"
                            : tag === "Instructor Led Sessions"
                            ? "bg-[#FFF0F0] text-[#E53935]"
                            : tag === "Mock Exam"
                            ? "bg-[#FFF0E6] text-[#E67E22]"
                            : tag === "Expert Guidance"
                            ? "bg-[#FFE6E6] text-[#D32F2F]"
                            : "bg-[#F0F0F0] text-[#555]"
                        }`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Title */}
                  <h3 className="text-[18px] font-semibold leading-[100%] tracking-[0.01em] text-brandDark mb-2">
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="text-[14px] text-[#555] mb-4">{service.desc}</p>

                  {/* Points */}
                  <ul className="space-y-2 mb-4">
                    {service.points.map((point, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2 text-[14px] text-[#555]"
                      >
                        <FileText className="w-4 h-4 text-[#E53935] flex-shrink-0 mt-0.5" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Bottom Section */}
                <div className="mt-auto">
                  {service.id === 1 && (
                    <button
                      className={`w-full py-3 rounded-md font-semibold text-[16px] transition ${service.buttonColor}`}
                    >
                      {service.button}
                    </button>
                  )}

                  {(service.id === 2 || service.id === 3) && (
                    <div className="h-[84px] flex items-end">
                      {/* Hover visible content */}
                      <div className="hidden group-hover:flex items-center justify-between w-full">
                        <div>
                          <p className="text-[20px] font-semibold text-brandDark">
                            {service.price}{" "}
                            <span className="text-gray-400 line-through text-[14px] ml-1">
                              {service.oldPrice}
                            </span>
                          </p>
                          <p className="text-sm text-[#E53935] flex items-center gap-1 mt-1">
                            <span className="text-lg leading-none">⏰</span>{" "}
                            {service.offerText}
                          </p>
                        </div>
                        <button className="bg-brandBlue text-white px-5 py-2.5 rounded-md font-semibold text-sm hover:bg-brandBlue transition">
                          {service.button}
                        </button>
                      </div>

                      {/* Non-hover (blank) */}
                      <div className="block group-hover:hidden w-full h-full"></div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
