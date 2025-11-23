import React from 'react'
import { motion } from 'framer-motion'
import Heading from '../Heading/Heading'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  fa1,
  fa2,
  fa3,
  fa4,
  faIndustry,
  faLeaf,
  faMedal
} from '@fortawesome/free-solid-svg-icons'
import { faTruck } from '@fortawesome/free-regular-svg-icons'

export default function Process() {
  return (
    <section className="relative py-20 bg-[#F9FAFB]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Heading */}
        <div className="text-center mb-20">
          <Heading content="Our" highlight="Process" />
          <p className="text-gray-500 text-lg max-w-2xl mx-auto mt-4">
            Every step refined for excellence, sustainability, and your satisfaction.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-1/2 top-0 hidden lg:block w-1 h-full bg-gradient-to-b from-green-700 to-green-900 transform -translate-x-1/2 rounded-full"></div>

          {/* Steps */}
          <div className="space-y-20">
            {steps.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 50, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.2, ease: 'easeOut' }}
                viewport={{ once: true }}
                className={`relative flex flex-col lg:flex-row items-center gap-y-8 lg:gap-y-0 ${
                  index % 2 === 0 ? 'lg:flex-row-reverse' : ''
                }`}
              >
                {/* Connector Dot */}
                <div className="hidden lg:flex absolute left-1/2 top-10 w-6 h-6 bg-green-600 rounded-full shadow-lg transform -translate-x-1/2 z-10"></div>

                {/* Card */}
                <div className="w-full lg:w-5/12 bg-white rounded-2xl shadow-lg p-8 transition-all duration-500 hover:shadow-2xl hover:-translate-y-2">
                  <div className="flex items-center mb-6">
                    <div className="flex items-center justify-center w-14 h-14 text-3xl text-white bg-gradient-to-br from-orange-400 to-orange-600 rounded-full shadow-lg">
                      {item.number}
                    </div>
                    <h4 className="ml-4 text-2xl font-bold text-green-600 capitalize">
                      {item.title}
                    </h4>
                  </div>
                  <p className="text-gray-600 leading-relaxed">{item.description}</p>
                </div>

                {/* Icon */}
                <div className="w-full lg:w-5/12 flex justify-center lg:justify-end mt-8 lg:mt-12 lg:mr-4">
                  <div className="flex items-center justify-center w-15 h-15 text-4xl text-white bg-orange-500 rounded-full shadow-md">
                    {item.icon}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

const steps = [
  {
    id: 1,
    number: <FontAwesomeIcon icon={fa1} />,
    title: 'Sourcing',
    description:
      'Premium seasonal produce from trusted farms, meeting the strictest quality and sustainability standards.',
    icon: <FontAwesomeIcon icon={faLeaf} />
  },
  {
    id: 2,
    number: <FontAwesomeIcon icon={fa2} />,
    title: 'Manufacturing',
    description:
      'Cutting-edge facilities preserving freshness and quality, with eco-conscious methods and minimal waste.',
    icon: <FontAwesomeIcon icon={faIndustry} />
  },
  {
    id: 3,
    number: <FontAwesomeIcon icon={fa3} />,
    title: 'Quality Control',
    description:
      'Meticulous multi-step inspections to ensure every product meets our high standards before delivery.',
    icon: <FontAwesomeIcon icon={faMedal} />
  },
  {
    id: 4,
    number: <FontAwesomeIcon icon={fa4} />,
    title: 'Logistics',
    description:
      'Optimized, temperature-controlled delivery routes ensuring speed, freshness, and reliability.',
    icon: <FontAwesomeIcon icon={faTruck} />
  }
]
