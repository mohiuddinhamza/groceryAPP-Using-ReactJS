import React from 'react'

export default function Button(props) {
  return (
    <div>
         <a
            href="#products"
            className="inline-block bg-orange-500 text-white text-sm md:text-lg font-semibold md:px-6 md:py-3 px-4 py-2 rounded-md shadow-md hover:bg-orange-600 hover:shadow-lg transition-all duration-300 ease-in-out"
          >
            {props.content}
          </a>
    </div>
  )
}
