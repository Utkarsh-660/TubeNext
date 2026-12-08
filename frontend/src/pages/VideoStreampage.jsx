import React, { useEffect, useState } from "react";
import { getVideoById } from "../services/videoapi.js";
import { useParams, Link } from "react-router-dom";
import { getVideoCommentsbyId } from "../services/commentapi.js";
import CommentSection from "../components/CommentSection.jsx";
import ThemeToggle from "../components/ThemeToggle.jsx";
function VideoStreampage() {
  const [loading, setloading] = useState(false);
  const [error, seterror] = useState(null);

  const [video, setvideo] = useState({});
  const [showFullDescription, setShowFullDescription] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const [isSubscribed, setIsSubscribed] = useState(false);
  //related to comments
  






  const { VideoId } = useParams();


  useEffect(() => {
    const videodetails = async () => {
      try {
        setloading(true);
        seterror(null);
        const result = await getVideoById(VideoId);
        setvideo(result);
      } catch (error) {
        seterror(error.message);
      } finally {
        setloading(false);
      }
    };
    if (VideoId) {
      videodetails();
    }
  }, [VideoId]);

  const videoData = video?.data || video || {};

  const channelName =
    videoData.owner?.[0]?.fullname ||
    videoData.owner?.fullname ||
    videoData.owner?.username ||
    "Creator";
  const channelAvatar =
    videoData.owner?.[0]?.avatar?.url || videoData.owner?.avatar?.url;
  

  return (
    <div className="min-h-screen bg-white dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100 transition-colors">
      {/* Top Navigation Bar */}
      <header className="w-full flex items-center justify-between px-6 py-3 border-b border-neutral-100 dark:border-neutral-800 sticky top-0 bg-white/95 dark:bg-neutral-950/95 backdrop-blur z-20">
        <Link
          to="/home"
          className="text-xl font-bold tracking-tight text-neutral-900 dark:text-white flex items-center gap-2 hover:opacity-80 transition"
        >
          <span className="text-lg">←</span>
          <span>TubeNext</span>
        </Link>
        <ThemeToggle />
      </header>

      {/* Watch Page Container */}
      <div className="max-w-[1780px] mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
        <div className="flex flex-col lg:flex-row gap-6">

          {/* Main Column: Video Player & Metadata Card */}
          <div className="flex-1 min-w-0">
            {/* YouTube 16:9 Aspect Video Player */}
            <div className="relative w-full aspect-video bg-black rounded-xl sm:rounded-2xl overflow-hidden shadow-lg">
              <video
                key={VideoId}
                controls
                autoPlay
                playsInline
                className="w-full h-full object-contain"
                src={`http://localhost:8000/api/v1/videos/stream/${VideoId}`}
                poster={videoData.ThumbnailFile || ""}
              >
                Your browser does not support the video tag.
              </video>
            </div>

            {/* Video Details Card (YouTube Style) */}
            <div className="mt-4">
              {/* 1. Video Title */}
              <h1 className="text-lg sm:text-xl md:text-2xl font-bold text-neutral-900 dark:text-white leading-tight">
                {videoData.title || (loading ? "Loading video title..." : "Video Title")}
              </h1>

              {/* 2. Channel Row & Action Buttons */}
              <div className="flex flex-wrap items-center justify-between gap-4 mt-3.5 pb-4 border-b border-neutral-100 dark:border-neutral-800">
                {/* Channel Info */}
                <div className="flex items-center gap-3">
                  {/* Channel Avatar */}
                  <div className="w-10 h-10 rounded-full overflow-hidden bg-neutral-200 dark:bg-neutral-800 flex items-center justify-center flex-shrink-0 border border-neutral-200 dark:border-neutral-700">
                    {channelAvatar ? (
                      <img
                        src={channelAvatar}
                        alt={channelName}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <span className="font-bold text-sm text-neutral-700 dark:text-neutral-200 uppercase">
                        {channelName?.[0] || "C"}
                      </span>
                    )}
                  </div>

                  {/* Channel Name & Sub Count */}
                  <div className="flex flex-col">
                    <h3 className="font-semibold text-sm sm:text-base text-neutral-900 dark:text-white leading-snug hover:text-neutral-700 dark:hover:text-neutral-300 cursor-pointer">
                      {channelName}
                    </h3>
                    <p className="text-xs text-neutral-500 dark:text-neutral-400">125K subscribers</p>
                  </div>

                  {/* Subscribe Button */}
                  <button
                    onClick={() => setIsSubscribed(!isSubscribed)}
                    className={`ml-3 px-4 py-2 rounded-full text-sm font-semibold transition ${isSubscribed
                        ? "bg-neutral-100 dark:bg-neutral-800 text-neutral-900 dark:text-neutral-100 hover:bg-neutral-200 dark:hover:bg-neutral-700"
                        : "bg-black dark:bg-white text-white dark:text-black hover:bg-neutral-800 dark:hover:bg-neutral-200"
                      }`}
                  >
                    {isSubscribed ? "Subscribed" : "Subscribe"}
                  </button>
                </div>

                {/* Action Buttons (Like, Share, Download) */}
                <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0">
                  {/* Segmented Like / Dislike Pill */}
                  <div className="flex items-center bg-neutral-100 dark:bg-neutral-800 hover:bg-neutral-200/80 dark:hover:bg-neutral-700/80 rounded-full transition overflow-hidden">
                    <button
                      onClick={() => setIsLiked(!isLiked)}
                      className={`flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium transition ${isLiked ? "text-blue-600 dark:text-blue-400 font-semibold" : "text-neutral-800 dark:text-neutral-200"
                        }`}
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill={isLiked ? "currentColor" : "none"}
                        stroke="currentColor"
                        strokeWidth="2"
                        className="w-4 h-4"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3" />
                      </svg>
                      <span>{isLiked ? 143 : 142}</span>
                    </button>
                    <div className="w-[1px] h-5 bg-neutral-300 dark:bg-neutral-700" />
                    <button className="px-3 py-2 text-neutral-800 dark:text-neutral-200 hover:bg-neutral-200 dark:hover:bg-neutral-700 transition">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        className="w-4 h-4"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M10 15v4a3 3 0 0 0 3 3l4-9V2H5.72a2 2 0 0 0-2 1.7l-1.38 9a2 2 0 0 0 2 2.3zm7-13h3a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2h-3" />
                      </svg>
                    </button>
                  </div>

                  {/* Share Pill */}
                  <button className="flex items-center gap-1.5 bg-neutral-100 dark:bg-neutral-800 hover:bg-neutral-200/80 dark:hover:bg-neutral-700 text-neutral-800 dark:text-neutral-200 px-3.5 py-2 rounded-full text-sm font-medium transition">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      className="w-4 h-4"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8m-4-6-4-4-4 4m4-4v13" />
                    </svg>
                    <span>Share</span>
                  </button>

                  {/* Download Pill */}
                  <button className="flex items-center gap-1.5 bg-neutral-100 dark:bg-neutral-800 hover:bg-neutral-200/80 dark:hover:bg-neutral-700 text-neutral-800 dark:text-neutral-200 px-3.5 py-2 rounded-full text-sm font-medium transition hidden sm:flex">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      className="w-4 h-4"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v12m0 0 4-4m-4 4-4-4m-5 8h18" />
                    </svg>
                    <span>Download</span>
                  </button>
                </div>
              </div>

              {/* 3. YouTube Description Box Card */}
              <div
                onClick={() => setShowFullDescription(!showFullDescription)}
                className="mt-3.5 bg-neutral-100/90 dark:bg-neutral-900 hover:bg-neutral-100 dark:hover:bg-neutral-800/80 rounded-xl p-3.5 sm:p-4 text-sm transition cursor-pointer"
              >
                {/* Stats Row */}
                <div className="flex items-center gap-2.5 font-semibold text-neutral-900 dark:text-white text-sm mb-1.5">
                  <span>{(videoData.Views || 0).toLocaleString()} views</span>
                  <span>•</span>
                  <span>
                    {videoData.createdAt
                      ? new Date(videoData.createdAt).toLocaleDateString(undefined, {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })
                      : "Recently uploaded"}
                  </span>
                </div>

                {/* Description Text */}
                <p
                  className={`text-neutral-800 dark:text-neutral-300 whitespace-pre-line leading-relaxed ${showFullDescription ? "" : "line-clamp-3"
                    }`}
                >
                  {videoData.description || "No description provided for this video."}
                </p>

                {/* Show more / Show less toggle */}
                <span className="inline-block mt-2 font-semibold text-neutral-900 dark:text-white text-xs sm:text-sm hover:underline">
                  {showFullDescription ? "Show less" : "...more"}
                </span>
              </div>

              {error && (
                <div className="mt-3 p-3 bg-red-50 dark:bg-red-950/50 text-red-700 dark:text-red-300 rounded-lg text-sm">
                  {error}
                </div>
              )}

              <CommentSection VideoId={VideoId} />
            </div>
          </div>

          {/* Right Column: Recommendations Sidebar Space */}
          <div className="w-full lg:w-[350px] xl:w-[400px] shrink-0">
            <h2 className="text-lg font-bold mb-3.5 text-neutral-900 dark:text-white">Up next</h2>
            <div className="text-sm text-neutral-500 dark:text-neutral-400 bg-neutral-50 dark:bg-neutral-900 p-6 rounded-2xl border border-dashed border-neutral-200 dark:border-neutral-800 text-center">
              Recommended videos will appear here.
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default VideoStreampage;