import React from 'react';
import FeatureCard from '../components/FeatureCard';
import { useNavigate } from 'react-router-dom';
function LandingPage() {
  console.log("ghhuyggf rgg")
  const upcomingFeatures = [
    {
      title: "Live Streaming",
      description: "Broadcast live streams in high definition and connect directly with your audience in real-time."
    },
    {
      title: "Live Chats During Streaming",
      description: "Engage in real-time chats with your viewers, send reactions, and build an active live community."
    },
    {
      title: "Creator Analytics",
      description: "Track viewer retention, engagement stats, and video performance with comprehensive analytics."
    }
  ];
const navigate=useNavigate();
  return (
    <div className="bg-black text-white px-6">
      {/* Hero Section: Full screen, centered */}
      <section className="min-h-screen flex flex-col justify-center items-center text-center">
        <div className="max-w-4xl mx-auto">
          {/* Main Headline */}
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-white leading-[1.15]">
            Welcome to VideoTube platform where you can watch, upload videos
          </h1>

          {/* Subtitle */}
          <p className="mt-6 text-base sm:text-lg md:text-xl text-neutral-400 max-w-2xl mx-auto font-normal leading-relaxed">
            Discover endless content, connect with creators, and share your own stories with the community.
          </p>

          {/* Action Buttons */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <button className="bg-white text-black text-sm sm:text-base font-medium px-6 py-3 rounded-full hover:bg-neutral-200 transition-colors duration-200 cursor-pointer">
              Start Watching
            </button>
            <button className="bg-neutral-900 text-white text-sm sm:text-base font-medium px-6 py-3 rounded-full border border-neutral-700 hover:bg-neutral-800 transition-colors duration-200 cursor-pointer"
            onClick={()=>navigate("/Login")}
            >
              Upload Video
            </button>
          </div>
        </div>
      </section>

      {/* Upcoming Features Section: 50 / 50 Split Layout */}
      <section className="min-h-screen py-20 max-w-6xl mx-auto w-full flex flex-col justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* Left Half (50% Width): Pure CSS Artistic "Coming Soon" */}
          <div className="flex flex-col justify-center select-none">
            <h2 className="font-serif text-7xl sm:text-8xl md:text-9xl font-normal tracking-tight leading-[0.9] text-white">
              <span>Coming</span>
              <br />
              <span className="relative inline-block mt-2">
                {/* Red accent block placed behind the lower portion of "Soon" */}
                <span className="absolute bottom-1 left-0 w-full h-[45%] bg-red-600 -z-0"></span>
                <span className="relative z-10">Soon</span>
              </span>
            </h2>

            <p className="mt-8 text-neutral-400 text-base sm:text-lg max-w-sm">
              We're building exciting new capabilities to supercharge your VideoTube experience.
            </p>
          </div>

          {/* Right Half (50% Width): Feature Cards Stack */}
          <div className="flex flex-col gap-4 sm:gap-5">
            {upcomingFeatures.map((feature, index) => (
              <FeatureCard
                key={index}
                title={feature.title}
                description={feature.description}
              />
            ))}
          </div>

        </div>
      </section>
    </div>
  );
}

export default LandingPage;
