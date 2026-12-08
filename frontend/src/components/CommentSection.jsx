import React, { useEffect, useState } from "react";
import { AddnewComment, getVideoCommentsbyId, updateCommentById ,deletecomment} from "../services/commentapi.js";
import CommentCard from "./CommentCard.jsx";
import { useSelector } from "react-redux";
function CommentSection({VideoId}){
  const user=useSelector((state)=>state.auth?.user);
const [comments, setcomments] = useState([]);
  const [comerror, coseterror] = useState(null);
  const [commentsloading, setcommentloading] = useState(false);
  const [page, setpage] = useState(1);
  const [hasNextPage, sethasNextpage] = useState(false);
  const limit = 10;

  //states for newcommnet
  const [newComment,setNewComment]=useState("")
  const [submitting,setSubmitting]=useState(false);
  const[addError,setAddError]=useState(null);

useEffect(() => {
  setpage(1);
  setcomments([]);
}, [VideoId]);

useEffect(() => {
    const getcomments = async () => {
      try {
        setcommentloading(true);
        coseterror(null);
        const response = await getVideoCommentsbyId({ page, limit, VideoId });

       console.log("the Comments is ",response);
       const newDocs=response.data?.docs || [];
       console.log(newDocs)
       setcomments((prev)=>(page===1 ? newDocs : [...prev,...newDocs]));
       sethasNextpage(response.data.hasNextPage || false);
       
      } catch (error) {
        coseterror(error.message);

      }
      finally{
        setcommentloading(false);
      }
    }
    getcomments();
  },[VideoId,page])
const handleUpdate=async(commentId,newText)=>{
try {
  const response=await updateCommentById({VideoId,commentId,content:newText});
  setcomments((prev)=>{
    return prev.map((c)=>{
     return  c._id===commentId?{...c,commentbody:newText}
      :c
    })
   
  })

  }
  
  catch (error) {
    coseterror(error.message || "Update failed")
  
}} 

const handleDelete=async(commentId)=>{
try {
   coseterror(null);
   await deletecomment({VideoId,commentId});
 
 setcomments((prev)=>{
   return prev.filter((c)=> c._id!== commentId)
 })
} catch (error) {
  coseterror(error.message || "Delete failed");
}

}

const handleAdd=async()=>{
const text=newComment.trim();
if(!text){
  return;
}
try {
  setSubmitting(true);
  setAddError(null);
  const res=await AddnewComment({ VideoId, content: text });
  const addedComment = user
    ? {
        ...res.data,
        owner: {
          _id: user._id,
          username: user.username,
          fullname: user.fullname,
          avatar: user.avatar,
        },
      }
    : res.data;
  setcomments((prev)=>([addedComment,...prev]));
  setNewComment("");
} catch (error) {
  setAddError(error.message || "Failed to add comment");
} finally {
  setSubmitting(false);
}
}

  return (
    <section className="mt-6 pt-6 border-t border-neutral-200 dark:border-neutral-800">
      {/* Comments Header */}
      <div className="flex items-center gap-6 mb-6">
        <h2 className="text-lg sm:text-xl font-bold text-neutral-900 dark:text-white">
          {comments.length} Comments
        </h2>
      </div>

      {/* Add Comment Form */}
      <div className="flex items-start gap-3.5 mb-8">
        {/* Current User Avatar */}
        <div className="w-10 h-10 rounded-full bg-neutral-200 dark:bg-neutral-800 flex items-center justify-center shrink-0 overflow-hidden border border-neutral-200 dark:border-neutral-700">
          {user?.avatar?.url ? (
            <img
              src={user.avatar.url}
              alt={user?.fullname || user?.username || "User"}
              className="w-full h-full object-cover"
            />
          ) : (
            <span className="text-sm font-semibold text-neutral-700 dark:text-neutral-200 uppercase">
              {user?.fullname?.[0] || user?.username?.[0] || "U"}
            </span>
          )}
        </div>

        {/* Input & Action Buttons */}
        <div className="flex-1 min-w-0">
          <input
            type="text"
            placeholder="Add a comment..."
            /* TODO: bind value and onChange */
            value={newComment}
            onChange={(e)=>{
              setNewComment(e.target.value)
            }}
            className="w-full bg-transparent border-b border-neutral-300 dark:border-neutral-700 focus:border-neutral-900 dark:focus:border-white pb-1.5 text-sm text-neutral-900 dark:text-neutral-100 placeholder:text-neutral-500 dark:placeholder:text-neutral-400 outline-none transition"
          />

          <div className="flex items-center justify-end gap-2 mt-2.5">
            <button
              type="button"
              onClick={() => {
                setNewComment("");
                setAddError(null);
              }}
              disabled={submitting}
              className="px-4 py-1.5 rounded-full text-sm font-medium text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleAdd}
              disabled={submitting || !newComment.trim()}
              className="px-4 py-1.5 rounded-full text-sm font-semibold bg-neutral-900 dark:bg-white text-white dark:text-black hover:bg-neutral-800 dark:hover:bg-neutral-200 disabled:bg-neutral-200 dark:disabled:bg-neutral-800 disabled:text-neutral-400 dark:disabled:text-neutral-500 transition cursor-pointer"
            >
              {submitting ? "Posting..." : "Comment"}
            </button>
          </div>
        </div>
      </div>

      {/* Error State */}
      {(comerror || addError) && (
        <div className="mb-4 p-3 rounded-xl bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-900 text-sm text-red-700 dark:text-red-300">
          {comerror || addError}
        </div>
      )}

      {/* TODO: Loading State */}
      { commentsloading &&  <div className="py-6 text-center text-sm text-neutral-500 dark:text-neutral-400">
        Loading comments...
      </div> }

      {/* Comments List */}
      <div className="space-y-5">
        {comments.map((c) => (
          <CommentCard key={c._id} comment={c} onUpdate={handleUpdate} onDelete={handleDelete} />
        ))}
      </div>

      {/* Pagination / Load More Button */}
      
        
        {hasNextPage && !commentsloading && (
          <div className="mt-6 flex justify-center">
          <button
          onClick={()=> setpage((p)=>(p+1))}
          /* TODO: increment page handler */
          className="px-5 py-2 rounded-full text-sm font-semibold bg-neutral-100 dark:bg-neutral-800 hover:bg-neutral-200 dark:hover:bg-neutral-700 text-neutral-900 dark:text-neutral-100 transition cursor-pointer"
        >
          Load more comments
        </button>
            </div>
        )}
        
  
    </section>
  );
}

export default CommentSection;
//CommentsLoding se doublecick par do pages ek saath nhi
//mange jatte