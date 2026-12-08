import React from 'react';
import { useNavigate } from 'react-router-dom';
function Card({ thumbnail, title, channelName, channelAvatar, duration, views,videoId }) {
  // Format seconds into mm:ss
  const navigate=useNavigate()
  const formatDuration = (seconds) => {
    if (!seconds) return null;
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  return (
    <div className="flex flex-col w-full cursor-pointer group" onClick={()=>navigate(`/watch/${videoId}`)}>
      {/* 1. Large 16:9 Thumbnail (Scales height automatically with width) */}
      <div className="relative w-full aspect-video rounded-2xl overflow-hidden bg-neutral-100 dark:bg-neutral-800 shadow-sm">
        <img
          src={thumbnail}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-200"
        />

        {/* Video duration badge */}
        {duration ? (
          <span className="absolute bottom-2.5 right-2.5 bg-black/85 text-white text-xs font-medium px-2 py-0.5 rounded-md tracking-tight">
            {formatDuration(duration)}
          </span>
        ) : null}
      </div>

      {/* 2. Details Row with larger typography and avatar */}
      <div className="flex gap-3.5 mt-3.5 px-0.5">
        {/* Channel Avatar Circle */}
        <div className="w-10 h-10 rounded-full overflow-hidden flex-shrink-0 bg-neutral-100 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 flex items-center justify-center">
          {channelAvatar ? (
            <img
              src={channelAvatar}
              alt={channelName}
              className="w-full h-full object-cover"
            />
          ) : (
            <span className="text-sm font-bold text-neutral-600 dark:text-neutral-300 uppercase">
              {channelName?.[0] || 'C'}
            </span>
          )}
        </div>

        {/* Title, Channel Name, and Views */}
        <div className="flex flex-col flex-1 min-w-0">
          <h3 className="font-semibold text-base sm:text-lg text-neutral-900 dark:text-neutral-100 line-clamp-2 leading-snug group-hover:text-black dark:group-hover:text-white">
            {title}
          </h3>
          <p className="text-sm text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-200 transition-colors mt-1 truncate">
            {channelName}
          </p>
          {views !== undefined && (
            <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 mt-0.5">
              {views.toLocaleString()} views
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export default Card;
