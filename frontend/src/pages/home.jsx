import React, { useEffect, useState,useRef } from "react";
import { useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { getVideos } from "../services/videoapi.js";
import Card from "../components/card.jsx";
import ThemeToggle from "../components/ThemeToggle.jsx";

function Home() {
  const user = useSelector((state) => state.auth?.user);
  const navigate = useNavigate();
  const [videos, setVideos] = useState([]);
  const [page, setPage] = useState(1);
  const [hasNextpage, sethasNextpage] = useState(false);
  const [loading, setloading] = useState(false);
  const [error, seterror] = useState(null);
  const limit = 6;
  const sentinelref = useRef(null);

  useEffect(() => {
    if (loading || !hasNextpage || error) return;

    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        setPage((p) => p + 1);
      }
    });

    const el = sentinelref.current;
    if (el) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, [loading, hasNextpage, error]);

  useEffect(() => {
    const fetchvideos = async () => {
      setloading(true);
      try {
        const result = await getVideos({ page, limit });
        const newDocs = result.data?.docs || [];

        // Deduplicate: Never add a video that is already in state
        setVideos((prev) => {
          if (page === 1) return newDocs;
          const existingIds = new Set(prev.map((v) => v._id));
          const uniqueDocs = newDocs.filter((v) => !existingIds.has(v._id));
          return [...prev, ...uniqueDocs];
        });

        sethasNextpage(result.data?.hasNextPage || false);
      } catch (err) {
        seterror(err);
      } finally {
        setloading(false);
      }
    };

    fetchvideos();
  }, [page]);

  return (
    <div className="min-h-screen bg-white dark:bg-neutral-950 text-black dark:text-neutral-100 transition-colors">
      {/* Top Bar Header (Kept Same) */}
      <header className="w-full flex items-center justify-between px-6 py-3 border-b border-neutral-100 dark:border-neutral-800">
        <Link to="/" className="text-xl font-bold tracking-tight text-neutral-900 dark:text-white">
          TubeNext
        </Link>

        <div className="flex items-center gap-3 mr-6">
          <ThemeToggle />
          {/* Upload Button */}
          <button
            className="bg-black dark:bg-white text-white dark:text-black px-4 py-2 rounded-full text-sm font-medium hover:bg-neutral-800 dark:hover:bg-neutral-200 transition"
            onClick={() => navigate("/upload")}
          >
            Upload
          </button>

          {/* Profile Picture Circle (Linked to /profile) */}
          <Link
            to="/profile"
            className="w-10 h-10 rounded-full overflow-hidden border border-gray-300 dark:border-neutral-700 flex items-center justify-center bg-gray-100 dark:bg-neutral-800 hover:opacity-80 transition"
          >
            {user?.avatar?.url ? (
              <img
                src={user.avatar.url}
                alt="Profile"
                className="w-full h-full object-cover"
              />
            ) : (
              <span className="text-sm font-semibold text-gray-600 dark:text-neutral-300 uppercase">
                {user?.fullname?.[0] || user?.username?.[0] || "U"}
              </span>
            )}
          </Link>
        </div>
      </header>

      {/* Main Content: 3x2 Grid (Exactly 6 cards in viewport) */}
      <main className="max-w-[1700px] mx-auto px-6 md:px-10 py-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-8 sm:gap-x-8 sm:gap-y-10">
          {videos.map((video) => {
            return (
              <Card
                videoId={video._id}
                key={video._id}
                title={video.title}
                thumbnail={video.ThumbnailFile}
                channelName={video.owner?.[0]?.fullname || video.owner?.fullname || "Creator"}
                channelAvatar={video.owner?.[0]?.avatar?.url || video.owner?.avatar?.url}
                duration={video.VideoDuration}
                views={video.Views}
              />
            );
          })}
        </div>
        
        {loading && <p className="text-center py-6 text-neutral-500 dark:text-neutral-400">Loading...</p>}
        {error && <p className="text-center py-6 text-red-600 dark:text-red-400">{error?.message || error}</p>}
        
      </main>
      <div ref={sentinelref} className="h-10"/>
    </div>
  );
}

export default Home;
