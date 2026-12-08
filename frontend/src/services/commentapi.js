

export const getVideoCommentsbyId = async ({ page, limit, VideoId }) => {
    const id = VideoId;
    const params = new URLSearchParams({ page, limit });

    try {
        const response = await fetch(`http://localhost:8000/api/v1/comments/${id}/?${params}`,
            {
                credentials: "include"
            }
        );
        const result = await response.json();
        if (!response.ok) {
            throw new Error(result.message || "failed to fetch");
        }
        return result;


    } catch (error) {
        console.log("something went wrong", error.message);
        throw error;


    }



}

export const updateCommentById=async({VideoId,commentId,content})=>{
    try {
        const res=await fetch(`http://localhost:8000/api/v1/comments/${VideoId}/${commentId}`,{
            method:"PATCH",
            headers:{"Content-Type":"application/json"},
            credentials:"include",
            body:JSON.stringify({content})
        });
        const result= await res.json();
        if(!res.ok){
            throw new Error(result.message || "Cannot update the comment ")
        }
        return result;
    } catch (error) {
        console.log(error.message);
        throw error;
        
    }

}
export const deletecomment=async({VideoId,commentId})=>{
    try {
        const res=await fetch(`http://localhost:8000/api/v1/comments/${VideoId}/${commentId}`,{
            method:"DELETE",
            credentials:"include"
        })
       const result=await res.json();
       if(!res.ok){
        throw new Error(result.message || "Cannot delete the comment ");
       }
       return result;
    } catch (error) {
        console.log("Somthing went wrong",error.message);
        throw error;
        
    }
}
export const toggleCommentLikeById = async (commentId) => {
    try {
        const res = await fetch(`http://localhost:8000/api/v1/likes/toggle/c/${commentId}`, {
            method: "POST",
            credentials: "include"
        });
        const result = await res.json();
        if (!res.ok) {
            throw new Error(result.message || "Cannot toggle like");
        }
        return result;
    } catch (error) {
        console.log("Something went wrong", error.message);
        throw error;
    }
};

export const AddnewComment = async ({ VideoId, content }) => {
    try {
        const res = await fetch(`http://localhost:8000/api/v1/comments/${VideoId}`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            credentials: "include",
            body: JSON.stringify({ content })
        });
        const result = await res.json();
        if (!res.ok) {
            throw new Error(result.message || "Cannot add the comment");
        }
        return result;
    } catch (error) {
        console.log("Something went wrong", error.message);
        throw error;
    }
};