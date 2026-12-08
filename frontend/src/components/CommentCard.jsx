import React, { useState } from "react";
import { useSelector } from "react-redux";
import { toggleCommentLikeById } from "../services/commentapi.js";

function CommentCard({ comment, onUpdate, onDelete }) {
  const user = useSelector((state) => state.auth?.user);
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(comment?.commentbody || "");
  const [isSaving, setIsSaving] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isLiked, setIsLiked] = useState(Boolean(comment?.isLiked));
  const [likesCount, setLikesCount] = useState(comment?.likesCount || 0);

  const isOwner = Boolean(
    user &&
      (comment?.owner?._id === user._id ||
        comment?.owner === user._id ||
        (comment?.owner?.username && comment.owner.username === user.username))
  );

  const handleSave = async () => {
    const trimmed = editText.trim();
    if (!trimmed || trimmed === comment?.commentbody) {
      setIsEditing(false);
      setEditText(comment?.commentbody || "");
      return;
    }
    try {
      setIsSaving(true);
      await onUpdate?.(comment._id, trimmed);
      setIsEditing(false);
    } finally {
      setIsSaving(false);
    }
  };

  const handleCancel = () => {
    setEditText(comment?.commentbody || "");
    setIsEditing(false);
  };

  const handleDeleteClick = async () => {
    try {
      setIsDeleting(true);
      await onDelete?.(comment._id);
    } finally {
      setIsDeleting(false);
    }
  };

  const handleToggleLike = async () => {
    const prevLiked = isLiked;
    const prevCount = likesCount;
    setIsLiked(!prevLiked);
    setLikesCount(prevLiked ? Math.max(0, prevCount - 1) : prevCount + 1);
    try {
      await toggleCommentLikeById(comment._id);
    } catch {
      setIsLiked(prevLiked);
      setLikesCount(prevCount);
    }
  };

  return (
    <div className="flex items-start gap-3.5 group">
      
      <div className="w-10 h-10 rounded-full bg-neutral-200 dark:bg-neutral-800 flex items-center justify-center shrink-0 overflow-hidden border border-neutral-200 dark:border-neutral-700">
{comment?.owner?.avatar?.url ?(<img src={comment.owner.avatar.url} className="w-full h-full object-cover" /> ):(<span className="text-sm font-semibold text-neutral-700 dark:text-neutral-200">{(comment?.owner?.username || comment?.owner?.fullname)?.[0]}</span>) }
      
       
      </div>

      {/* Comment Content */}
      <div className="flex-1 min-w-0">
        {/* Author & Timestamp */}
        <div className="flex items-center gap-2 mb-1">
          <span className="text-xs sm:text-sm font-semibold text-neutral-900 dark:text-neutral-100 hover:text-neutral-700 dark:hover:text-neutral-300 cursor-pointer">
            {comment?.owner?.fullname || comment?.owner?.username}
          </span>
          <span className="text-xs text-neutral-500 dark:text-neutral-400">
            {comment?.createdAt || "just Now"}
          </span>
        </div>

        {/* Comment Body (or Inline Edit Input when editing) */}
        {isEditing ? (
          <div className="mt-1">
            <input
              type="text"
              value={editText}
              onChange={(e) => setEditText(e.target.value)}
              className="w-full bg-transparent border-b border-neutral-300 dark:border-neutral-700 focus:border-neutral-900 dark:focus:border-white pb-1 text-sm text-neutral-900 dark:text-neutral-100 outline-none transition"
            />
            <div className="flex items-center justify-end gap-2 mt-2">
              <button
                type="button"
                onClick={handleCancel}
                disabled={isSaving}
                className="px-3 py-1 rounded-full text-xs font-medium text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSave}
                disabled={isSaving || !editText.trim()}
                className="px-3 py-1 rounded-full text-xs font-semibold bg-neutral-900 dark:bg-white text-white dark:text-black hover:bg-neutral-800 dark:hover:bg-neutral-200 disabled:bg-neutral-200 dark:disabled:bg-neutral-800 disabled:text-neutral-400 dark:disabled:text-neutral-500 transition cursor-pointer"
              >
                {isSaving ? "Saving..." : "Save"}
              </button>
            </div>
          </div>
        ) : (
          <p className="text-sm text-neutral-800 dark:text-neutral-200 leading-relaxed break-words">
            {comment?.commentbody || " "}
          </p>
        )}

        {/* Comment Actions (Like, Edit, Delete) */}
        <div className="flex items-center gap-4 mt-2">
          <button
            type="button"
            onClick={handleToggleLike}
            className={`flex items-center gap-1.5 text-xs font-medium transition cursor-pointer ${
              isLiked ? "text-blue-600 dark:text-blue-400" : "text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-200"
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
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"
              />
            </svg>
            <span>{likesCount}</span>
          </button>

          {isOwner && !isEditing && (
            <>
              <button
                type="button"
                onClick={() => {
                  setEditText(comment?.commentbody || "");
                  setIsEditing(true);
                }}
                className="text-xs font-medium text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-200 opacity-0 group-hover:opacity-100 transition cursor-pointer"
              >
                Edit
              </button>

              <button
                type="button"
                onClick={handleDeleteClick}
                disabled={isDeleting}
                className="text-xs font-medium text-neutral-500 dark:text-neutral-400 hover:text-red-600 dark:hover:text-red-400 opacity-0 group-hover:opacity-100 transition cursor-pointer"
              >
                {isDeleting ? "Deleting..." : "Delete"}
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default CommentCard;