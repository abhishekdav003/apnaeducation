import React, { useState, useEffect } from "react";
import HeroSection from "../components/HeroSection";

const About = () => {
  const [isVisible, setIsVisible] = useState({});

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible((prev) => ({ ...prev, [entry.target.id]: true }));
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = document.querySelectorAll(".animate-on-scroll");
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const features = [
    {
      icon: "ri-user-star-line",
      title: "Expert Counselors",
      description:
        "Our team consists of experienced education counselors who understand the nuances of international medical education and admission processes.",
    },
    {
      icon: "ri-eye-line",
      title: "Transparent Process",
      description:
        "No hidden costs, no false promises. We believe in complete transparency throughout the admission process, keeping you informed at every step.",
    },
    {
      icon: "ri-global-line",
      title: "Global Network",
      description:
        "Strong partnerships with 50+ universities across 8 countries, giving you access to diverse opportunities and the best fit for your profile.",
    },
    {
      icon: "ri-customer-service-2-line",
      title: "24/7 Support",
      description:
        "Round-the-clock assistance for all your queries, concerns, and emergencies. We're always here when you need us most.",
    },
    {
      icon: "ri-trophy-line",
      title: "Proven Success",
      description:
        "With a 98% success rate and 500+ happy students, our track record speaks for itself. Your success is our greatest achievement.",
    },
    {
      icon: "ri-roadmap-line",
      title: "End-to-End Service",
      description:
        "From university selection to visa approval and travel arrangements, we handle every aspect of your study abroad journey.",
    },
  ];

  const stats = [
    {
      number: "500+",
      label: "Students Guided",
      icon: "ri-graduation-cap-line",
    },
    { number: "6+", label: "Years Experience", icon: "ri-time-line" },
    { number: "50+", label: "Partner Universities", icon: "ri-building-line" },
    { number: "98%", label: "Success Rate", icon: "ri-bar-chart-line" },
  ];

  return (
    <div className="">
      {/* Hero Section */}
      <HeroSection title="About" highlight="Apna Education" />

      {/* Company Overview Section */}
      <section className="py-16 bg-white relative" id="overview">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Text Content */}
            <div
              className={`animate-on-scroll ${
                isVisible["overview-text"] ? "visible" : ""
              }`}
              id="overview-text"
            >
              <div className="relative mb-10">
                <h2 className="text-5xl md:text-6xl lg:text-6xl font-semibold">
                  <span className="text-gray-900">Who We Are</span>
                </h2>
                <div className="absolute -left-8 top-0 w-2 h-full bg-[#1e73be]"></div>
              </div>

              <div className="space-y-6 text-gray-700">
                <p className="text-xl leading-relaxed">
                  <strong className="text-[#1e73be]">ApnaEducation</strong> is a
                  leading educational consultancy specializing in MBBS
                  admissions for Indian students seeking quality medical
                  education both in India and abroad. Since our establishment in
                  2019, we have been committed to bridging the gap between
                  aspiring medical students and world-class educational
                  opportunities.
                </p>
                <p className="text-lg leading-relaxed text-gray-800">
                  Our mission is simple yet powerful: to make international
                  medical education accessible, affordable, and achievable for
                  every deserving student. We understand that pursuing MBBS
                  abroad can be overwhelming, and that's where we step in to
                  provide comprehensive guidance and unwavering support
                  throughout your journey.
                </p>
              </div>
            </div>

            {/* Image Section */}
            <div
              className={`animate-on-scroll ${
                isVisible["overview-image"] ? "visible" : ""
              }`}
              id="overview-image"
            >
              <div className="relative">
                <div className=""></div>
                <img
                  src="./images/who.jpg"
                  alt="ApnaEducation team"
                  className="relative w-full shadow-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Director Section - NEW */}
      <section className="py-16 bg-gradient-to-br from-gray-50 to-blue-50 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4">
          <div
            className={`text-center mb-12 animate-on-scroll ${
              isVisible["director-header"] ? "visible" : ""
            }`}
            id="director-header"
          >
            <h2 className="text-5xl md:text-6xl lg:text-6xl font-semibold text-gray-900 mb-6">
              Meet Our Director
            </h2>
            <div className="w-32 h-1 bg-[#1e73be] mx-auto"></div>
          </div>

          <div className="max-w-5xl mx-auto">
            <div
              className={`animate-on-scroll ${
                isVisible["director-card"] ? "visible" : ""
              }`}
              id="director-card"
            >
              <div className="bg-white shadow-2xl overflow-hidden">
                <div className="grid grid-cols-1 lg:grid-cols-5 gap-0">
                  {/* Director Photo */}
                  <div className="lg:col-span-2 relative">
                    <div className="h-full min-h-[400px] lg:min-h-[500px] relative overflow-hidden group">
                      <img
                        src="director.jpeg"
                        alt="Mithun Gupta - Director"
                        className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#1e73be]/20 to-transparent"></div>
                    </div>
                  </div>

                  {/* Director Info */}
                  <div className="lg:col-span-3 p-10 lg:p-14 flex flex-col justify-center">
                    <div className="mb-6">
                      <h3 className="text-4xl font-bold text-gray-900 mb-2">
                        Mithun Gupta
                      </h3>
                      <div className="flex items-center gap-3 mb-4">
                        <div className="h-1 w-16 bg-[#1e73be]"></div>
                        <p className="text-xl text-[#1e73be] font-semibold">
                          Director & Founder
                        </p>
                      </div>
                    </div>

                    <div className="space-y-5 text-gray-700 leading-relaxed">
                      <p className="text-lg">
                        With a vision to transform the landscape of medical education
                        consultancy in India, Mithun Gupta founded ApnaEducation in
                        2019. His commitment to transparency, excellence, and
                        student-centric approach has helped hundreds of aspiring
                        doctors achieve their dreams.
                      </p>
                      <p className="text-lg">
                        Under his leadership, ApnaEducation has grown into a trusted
                        name in MBBS admissions, establishing strong partnerships
                        with 50+ universities worldwide and maintaining an impressive
                        98% success rate.
                      </p>
                    </div>

                    <div className="mt-8 pt-8 border-t-2 border-gray-200">
                      <div className="flex flex-wrap gap-6">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 bg-[#1e73be] flex items-center justify-center">
                            <i className="ri-award-line text-white text-xl"></i>
                          </div>
                          <div>
                            <p className="text-sm text-gray-500">Experience</p>
                            <p className="font-semibold text-gray-900">6+ Years</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 bg-[#1e73be] flex items-center justify-center">
                            <i className="ri-user-smile-line text-white text-xl"></i>
                          </div>
                          <div>
                            <p className="text-sm text-gray-500">Students Guided</p>
                            <p className="font-semibold text-gray-900">500+</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="py-16 bg-[#1e73be44] relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Mission Card */}
            <div
              className={`group animate-on-scroll ${
                isVisible["mission-card"] ? "visible" : ""
              }`}
              id="mission-card"
            >
              <div className="bg-white h-full p-12 hover:transform hover:scale-105 transition-all duration-500">
                <div className="border-b-4 border-[#1e73be] pb-6 mb-8">
                  <div className="w-20 h-20 bg-[#1e73be] flex items-center justify-center mb-6">
                    <i className="ri-focus-2-line text-white text-3xl"></i>
                  </div>
                  <h3 className="text-3xl font-bold text-[#1e73be]">
                    Our Mission
                  </h3>
                </div>
                <p className="text-gray-600 leading-relaxed text-lg">
                  To empower aspiring medical professionals by providing
                  comprehensive guidance, transparent processes, and continuous
                  support in their journey towards achieving their MBBS dreams.
                  We strive to make quality medical education accessible to
                  every deserving student through our expertise and global
                  partnerships.
                </p>
              </div>
            </div>

            {/* Vision Card */}
            <div
              className={`group animate-on-scroll ${
                isVisible["vision-card"] ? "visible" : ""
              }`}
              id="vision-card"
            >
              <div className="bg-white h-full p-12 hover:transform hover:scale-105 transition-all duration-500">
                <div className="border-b-4 border-[#1e73be] pb-6 mb-8">
                  <div className="w-20 h-20 bg-[#1e73be] flex items-center justify-center mb-6">
                    <i className="ri-eye-line text-white text-3xl"></i>
                  </div>
                  <h3 className="text-3xl font-bold text-[#1e73be]">
                    Our Vision
                  </h3>
                </div>
                <p className="text-gray-600 leading-relaxed text-lg">
                  To become the most trusted and preferred educational
                  consultancy for medical education globally. We envision a
                  future where geographical boundaries don't limit educational
                  opportunities, and every student can access world-class
                  medical education that matches their aspirations and
                  capabilities.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-16 bg-white relative">
        <div className="max-w-7xl mx-auto px-4">
          <div
            className={`text-center mb-16 animate-on-scroll ${
              isVisible["why-header"] ? "visible" : ""
            }`}
            id="why-header"
          >
            <h2 className="text-5xl md:text-6xl lg:text-6xl font-semibold text-gray-900 mb-6">
              Why Choose Us
            </h2>
            <div className="w-32 h-1 bg-[#1e73be] mx-auto mb-6"></div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              What sets us apart in the competitive world of education
              consultancy
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                
              >
                <div className="h-full bg-white border-2 border-[#1e73be] p-10 ">
                  <div className="w-16 h-16 bg-[#1e73be] flex items-center justify-center mb-8 group-hover:bg-white transition-colors">
                    <i
                      className={`${feature.icon} text-white text-2xl group-hover:text-[#1e73be] transition-colors`}
                    ></i>
                  </div>

                  <h3 className="text-2xl font-bold text-[#1e73be] mb-6 group-hover:text-white transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed group-hover:text-gray-300 transition-colors">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes slide-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fade-in {
          animation: fade-in 1s ease-out;
        }

        .animate-slide-up {
          animation: slide-up 1s ease-out 0.3s both;
        }

        .animate-on-scroll {
          opacity: 0;
          transform: translateY(30px);
          transition: all 0.8s ease-out;
        }

        .animate-on-scroll.visible {
          opacity: 1;
          transform: translateY(0);
        }

        .delay-1000 {
          animation-delay: 1000ms;
        }
      `}</style>
    </div>
  );
};

export default About;