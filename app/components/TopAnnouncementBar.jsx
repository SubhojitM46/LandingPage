import Image from "next/image";
import leftHorn from "../../public/leftHorn.png";   
import rightHorn from "../../public/rightHorn.png"; 

export default function TopAnnouncementBar() {
  return (
    // Outer Container: Full width, blue background, fixed height, centered content
    <div className="w-full bg-[#0072CE] h-[50px] flex items-center justify-center">
      
      {/* Inner Content Group: This single flex container holds all 5 elements. 
          The entire group is centered due to the parent's justify-center.
          I've used space-x-2 and then margin utilities to create the specific large gaps
          seen in the image (especially around the button). */}
      <div className="flex items-center">
        
        {/* Left Kite Icon */}
        <Image 
          src={leftHorn} 
          alt="left kite icon" 
          width={30} 
          height={30} 
          className="object-contain mr-3 sm:mr-4" // Use margin-right for the gap
        />

        {/* Central Content (Text) */}
        <p className="text-white font-semibold text-[14px] flex-shrink-0 mr-4 sm:mr-6"> {/* Use margin-right for gap before button */}
          Kickstart Your Learning Journey — Now Up to 50% Off
        </p>
        
        {/* Button */}
        <button className="bg-white text-[#0072CE] font-medium px-4 py-1 rounded-[4px] text-[13px] hover:bg-gray-100 transition shadow-sm flex-shrink-0 mr-4 sm:mr-6"> {/* Use margin-right for gap after button */}
          Grab Now
        </button>
        
        {/* Central Content (Ends Soon) */}
        <p className="text-white font-semibold text-[14px] flex-shrink-0">
          Ends Soon!
        </p>

        {/* Right Kite Icon */}
        <Image 
          src={rightHorn} 
          alt="right kite icon" 
          width={30} 
          height={30} 
          className="object-contain ml-3 sm:ml-4" // Use margin-left for the gap
        />
        
      </div>
    </div>
  );
}