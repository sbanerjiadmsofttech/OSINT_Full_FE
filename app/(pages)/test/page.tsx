import YouTubeCustomPlayer from "@/components/customComponents/YoutubeVideoPlayer";
import React from "react";

const page = () => {
  return (
    <div className="text-white">
      <h2>YouTube Video Player</h2>
      <YouTubeCustomPlayer
        src="https://www.youtube.com/embed/y8GarOCKJuo"
        // autoPlay={true}
        className="w-[700px] h-[300px]"
      />
    </div>
  );
};

export default page;
