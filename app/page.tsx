'use client'

import Image from 'next/image'
import { useState } from 'react'

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isExpanded, setIsExpanded] = useState(false)
  const totalSlides = 3

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % totalSlides)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides)
  }

  const allServices = [
    'Prestigious Business Address',
    'Professional Live Call Answering',
    'Personalized Call Transferring',
    'Business Phone/Fax Number',
    'Professional Mail Receipt',
    'Voicemail/Fax Converted to Email',
    'Digital Mail Notifications by Mail X'
  ]
  return (
    <div className="min-h-screen bg-white py-4 md:py-10">
      <nav className="bg-white px-4 md:px-0">
        <div className="max-w-7xl mx-auto">
          <div className="text-sm flex items-center">
            <span className="text-gray-800 font-medium">Locations</span>
            <span className="text-gray-400 mx-1">&gt;</span>
            <span className="text-gray-800 font-medium">{`{state}`}</span>
            <span className="text-gray-400 mx-1">&gt;</span>
            <span className="text-blue-600 font-medium">{`{city}`}</span>
          </div>
        </div>
      </nav>


      <div className="max-w-7xl mx-auto px-4 md:px-0">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-6 md:mb-8 mt-4 md:mt-0">
          <div className="mb-4 md:mb-0">
            <h1 className="text-2xl md:text-4xl font-bold mb-2">
              <span className="text-gray-800">Virtual office in </span>
              <span className="text-blue-400">{`{city}`}</span>
            </h1>
            <p className="text-sm md:text-base text-gray-700 font-normal">
              <span>{`{city}`} </span>
              <span>Virtual Business Address & Live Receptionist Answering Service</span>
            </p>
          </div>
          
          <div className="flex flex-wrap gap-3 md:gap-6 items-center mt-4 md:mt-0 justify-end">
            <div className="flex items-center">
              <Image
                src="/BBB.png"
                alt="BBB A+ Rating"
                width={120}
                height={60}
                className="object-contain w-20 h-10 md:w-[120px] md:h-[60px]"
              />
            </div>
            <div className="flex items-center">
              <Image
                src="/Trustpilot.png"
                alt="Trustpilot Rating"
                width={90}
                height={80}
                className="object-contain w-16 h-14 md:w-[90px] md:h-[80px]"
              />
            </div>
            <div className="flex items-center">
              <Image
                src="/Google.png"
                alt="Google Rating"
                width={120}
                height={80}
                className="object-contain w-20 h-14 md:w-[120px] md:h-[80px]"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-8 items-stretch">
          <div className="lg:col-span-2 flex min-h-[300px] md:min-h-[calc(100%+100px)]">
            <div className="relative w-full h-[300px] md:h-full rounded-lg overflow-hidden">
              <Image
                src="/Carousel_image.png"
                alt="Cityscape"
                fill
                className="object-cover"
                priority
              />
              
              <button 
                onClick={prevSlide}
                className="hidden md:block absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/90 hover:bg-white rounded-full p-2 md:p-3 shadow-lg transition-all z-10"
              >
                <svg className="w-5 h-5 md:w-6 md:h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button 
                onClick={nextSlide}
                className="hidden md:block absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/90 hover:bg-white rounded-full p-2 md:p-3 shadow-lg transition-all z-10"
              >
                <svg className="w-5 h-5 md:w-6 md:h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
              
              <div className="absolute bottom-[20px] md:bottom-[160px] left-16 md:left-[50%] md:transform md:-translate-x-1/2 z-10">
                <div className="bg-white/80 rounded-full px-3 py-1.5 flex items-center gap-1.5">
                  {[...Array(totalSlides)].map((_, index) => (
                    <div
                      key={index}
                      className={`rounded-full transition-all ${
                        index === currentSlide
                          ? 'w-2.5 h-2.5'
                          : 'w-2 h-2'
                      }`}
                      style={{
                        backgroundColor: index === currentSlide ? '#36BFFA' : '#D1D5DB'
                      }}
                    />
                  ))}
                </div>
              </div>
              
              <div className="hidden md:block absolute bottom-0 left-0 right-0 text-white p-3 md:p-4 rounded-b-lg" style={{ backgroundColor: '#36BFFA' }}>
                <div className="grid grid-cols-2 gap-x-2 md:gap-x-4 gap-y-1 md:gap-y-2">
                  <div>
                    <p className="text-lg md:text-2xl font-bold">{`{city}, {STATE}`}</p>
                  </div>
                  <div className="flex justify-end items-start">
                    <div className="flex gap-0.5 md:gap-1">
                      {[...Array(5)].map((_, i) => (
                        <span key={i} className="text-white text-sm md:text-lg">★</span>
                      ))}
                    </div>
                  </div>
                  <div className="space-y-0.5 md:space-y-1">
                    <p className="text-xs md:text-base">200 E Robinson Street, Suite 1120</p>
                    <p className="text-xs md:text-base">{`{city} {state}32801`}</p>
                    <p className="text-xs md:text-base">(407) 559 - 2000</p>
                  </div>
                  <div className="flex justify-end items-end">
                    <p className="text-lg md:text-2xl font-bold">$99/mo</p>
                  </div>
                </div>
              </div>
              
              <div className="md:hidden absolute right-0 top-0 h-[300px] w-3/6 text-white p-4 rounded-r-lg flex flex-col justify-center" style={{ backgroundColor: '#36BFFA' }}>
                <div className="space-y-3">
                  <div>
                    <p className="text-base font-bold">{`{city}, {STATE}`}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs">200 E Robinson Street, Suite 1120</p>
                    <p className="text-xs">{`{city} {state}32801`}</p>
                    <p className="text-xs">(407) 559 - 2000</p>
                  </div>
                  <div className="flex items-center justify-between pt-2">
                    <div className="flex gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <span key={i} className="text-white text-sm">★</span>
                      ))}
                    </div>
                    <p className="text-base font-bold">$99/mo</p>
                  </div>
                  <button 
                    className="w-full bg-white text-gray-900 font-semibold py-2.5 px-4 rounded-lg transition-colors mt-3 shadow-md text-xs"
                  >
                    Select this location
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:hidden w-full mt-4">
            <div className="bg-white px-4 py-4 w-full">
              <h2 className="text-base text-gray-900 mb-4">
                When We Say <span className="font-bold">All-Inclusive</span>,<br />
                We Mean <span className="font-bold">ALL-INCLUSIVE</span>:
              </h2>
              
              <ul className="space-y-3 mb-3">
                {allServices.slice(0, 3).map((service, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <div className="flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center mt-0.5" style={{ backgroundColor: '#E0F2FE' }}>
                      <svg className="w-3 h-3" style={{ color: '#36BFFA' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-gray-900 text-xs leading-relaxed">{service}</span>
                  </li>
                ))}
                {isExpanded && allServices.slice(3).map((service, index) => (
                  <li key={index + 3} className="flex items-start gap-2">
                    <div className="flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center mt-0.5" style={{ backgroundColor: '#E0F2FE' }}>
                      <svg className="w-3 h-3" style={{ color: '#36BFFA' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-gray-900 text-xs leading-relaxed">{service}</span>
                  </li>
                ))}
                <li>
                  <button 
                    onClick={() => setIsExpanded(!isExpanded)}
                    className="flex items-center gap-2 text-gray-700 hover:text-gray-900 transition-colors"
                  >
                    <svg className="w-4 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      {isExpanded ? (
                        <>
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 11l7-7 7 7" />
                        </>
                      ) : (
                        <>
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 5l-7 7-7-7" />
                        </>
                      )}
                    </svg>
                    <span className="text-xs leading-relaxed">{isExpanded ? 'See Less Features' : 'See All Features'}</span>
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <div className="hidden lg:flex lg:col-span-1 min-h-[500px] md:min-h-[calc(100%+100px)]">
            <div className="bg-white px-4 md:px-6 w-full flex flex-col justify-between">
              <div>
                <h2 className="text-lg md:text-xl text-gray-900 mb-4 md:mb-6">
                  When We Say <span className="font-bold">All-Inclusive</span>,<br />
                  We Mean <span className="font-bold">ALL-INCLUSIVE</span>:
                </h2>
                
                <ul className="space-y-3 md:space-y-4">
                  {allServices.map((service, index) => (
                    <li key={index} className="flex items-start gap-2 md:gap-3">
                      <div className="flex-shrink-0 w-5 h-5 md:w-6 md:h-6 rounded-full flex items-center justify-center mt-0.5" style={{ backgroundColor: '#E0F2FE' }}>
                        <svg className="w-3 h-3 md:w-4 md:h-4" style={{ color: '#36BFFA' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <span className="text-gray-900 text-xs md:text-sm leading-relaxed">{service}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="text-base md:text-lg text-gray-900 mb-3 md:mb-4">
                  All for only <span className="font-bold" style={{ color: '#36BFFA' }}>$99</span>/month
                </p>
              </div>

              <div>
                <button 
                  className="w-full text-white font-semibold py-2.5 md:py-3 px-4 md:px-6 rounded-lg transition-colors text-sm md:text-base"
                  style={{ 
                    backgroundColor: '#36BFFA'
                  }}
                >
                  Select This Location
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
