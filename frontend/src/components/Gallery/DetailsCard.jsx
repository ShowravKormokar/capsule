import React from 'react';
import { IoClose } from 'react-icons/io5';

const DetailsCard = ({ onClose }) => {

    const details = [
        { label: "Square footage", value: "22m2" },
        { label: "Bed", value: "King Size" },
        { label: "Shifting Window", value: "Available" },
        { label: "Air Condition", value: "Available" },
        { label: "Jacuzzi", value: "Available" },
        { label: "Terrace", value: "None" },
    ];
    
    return (
        <div className="w-full  h-[30vh] flex items-center justify-center bg-[#1c1a18] p-6">
            <div className="relative w-[40vw] h-[30vh] rounded-[40px] bg-gradient-to-b from-[#2a2724] to-[#1f1c19] p-10 text-[#e7e2da] shadow-2xl">

                {/* Top Section */}
                <div className="flex justify-between items-start gap-4">
                    <div>
                        <h1 className="text-4xl font-semibold tracking-tight">
                            Details
                        </h1>
                        <p className="text-sm text-[#b7b0a7] mt-1">
                            (Classic Capsule®)
                        </p>
                    </div>

                    <img
                        src="/your-image.jpg"  // replace with your image
                        alt="Capsule"
                        className="w-40 h-24 object-cover rounded-2xl"
                    />
                </div>

                {/* Description */}
                <p className="mt-8 text-[#b7b0a7] leading-relaxed max-w-lg">
                    Classic Capsule® boasts refined aesthetics and a modern interior,
                    creating an intimate retreat in a desert landscape.
                </p>

                {/* Divider List */}
                <div className="mt-4 space-y-5">
                    {details.map((item, index) => (
                        <div key={index}>
                            <div className="flex justify-between text-[15px]">
                                <span className="text-[#d8d2c8]">{item.label}</span>
                                <span className="text-[#e7e2da]">{item.value}</span>
                            </div>

                            {index !== details.length - 1 && (
                                <div className="mt-4 h-[1px] bg-[#3a3632]" />
                            )}
                        </div>
                    ))}
                </div>

                {/* Reserve Link */}
                <div className="mt-8">
                    <button className="underline text-[#e7e2da] hover:opacity-80 transition">
                        Ready to reserve?
                    </button>
                </div>

                {/* Bottom Cost Pill */}
                <div className="absolute bottom-6 left-6 right-6">
                    <div className="bg-[#11100f] rounded-full px-8 py-5 flex justify-between items-center">
                        <span className="text-[#b7b0a7]">Cost</span>
                        <span className="font-semibold text-lg">
                            2000 USD <span className="text-[#b7b0a7] font-normal">/ Night</span>
                        </span>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default DetailsCard;