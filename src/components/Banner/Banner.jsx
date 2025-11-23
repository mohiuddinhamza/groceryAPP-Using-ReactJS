import React from 'react';

export default function Banner({ title, bgImg }) {
  return (
    <div
      className="h-[50vh] mt-20 relative flex items-center justify-center bg-center bg-cover"
      style={{ backgroundImage: `url(${bgImg})` }}
    >
      <div className="absolute inset-0 bg-black/50 z-0"></div>
      <h2 className="relative z-10 text-3xl sm:text-4xl text-white font-bold bg-black/30 px-6 py-4 rounded-xl shadow-lg">
        {title}
      </h2>
    </div>
  );
}


