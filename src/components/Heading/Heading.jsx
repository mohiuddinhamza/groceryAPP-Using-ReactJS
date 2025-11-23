import React from "react";

export default function Heading(props) {
  return (
    <section>
      <div className="py-4">
        <div className="w-fit mx-auto mt-2 self-end">
          <h2 className="text-3xl md:text-5xl font-bold text-green-800 flex  justify-center items-center ">
            {props.content} <span className="text-orange-500 relative p-1.5"> {props.highlight} </span>
          </h2>
          <div className="md:w-25 w-16 md:mt-4 mt-2 bg-green-800 h-1 ml-auto">
            {" "}
          </div>
        </div>
      </div>
    </section>
  );
}
