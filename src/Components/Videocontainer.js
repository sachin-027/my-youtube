import { useEffect, useState } from "react";
import { YOUTUBE_VIDEOS_API } from "../Utils/constant";
import Videoscard from "./Videoscard";
import { Link } from "react-router-dom";

const Videocontainer = () => {
  const [videos, setVideos] = useState([]);

  useEffect(() => {
    getVideos();
  }, []);

  const getVideos = async () => {
    const data = await fetch(YOUTUBE_VIDEOS_API);
    const json = await data.json();
    console.log(json.items);
    setVideos(json.items);
  };

  return (
    <div className="p-4 flex-1 overflow-auto">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {videos.map((video) => (
          <Link key={video.id} to={"/watch?v=" + video.id}>
            <Videoscard info={video} />
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Videocontainer;
