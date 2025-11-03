"use client";
import Image from "next/image";
import mentorBanner from "/public/Frame 434 (1).png"; // same image path

export default function ExpertMentorSection() {
  return (
    <div className="relative w-[90%] max-w-7xl mx-auto mt-12 mb-16 rounded-2xl overflow-hidden">
      {/* Background Image */}
      <Image
        src={mentorBanner}
        alt="Book 1:1 call with our Expert Mentor"
        className="object-cover w-full rounded-2xl"
        priority
      />

      {/* Button Overlay (fixed position) */}
        <button
        className="absolute top-1/2 left-[79%] -translate-y-[-62%] bg-[#0070D1] hover:bg-[#005bb0] text-white font-medium text-[15px] px-6 py-3 rounded-md transition"
      >
        Ask Questions
      </button>
    </div>
  );
}
