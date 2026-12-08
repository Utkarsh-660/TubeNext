export const getVideos = async ({ page = 1, limit = 10 }) => {
    const params = new URLSearchParams({ page, limit });
    try {
        const response = await fetch(`http://localhost:8000/api/v1/videos/?${params}`, {
            credentials: "include"
        });
        const result = await response.json();
        console.log(result);
        if (!response.ok) {
            throw new Error(result.message || "Failed to fetch");
        }
        return result;
    } catch (error) {
        console.log("Something went wrong", error.message);
    }
};

export const getVideoById = async (videoId) => {
    // Supports direct string (videoId), { videoId }, or { VideoId }
    const id = videoId;

    try {
        const response = await fetch(`http://localhost:8000/api/v1/videos/${id}`, {
            credentials: "include"
        });
        const result = await response.json();
        if (!response.ok) {
            throw new Error(result.message || "Failed to fetch");
        }
        return result;
    } catch (error) {
        console.log("Something went wrong", error.message);
        throw error;
    }
};
