import React from "react";

const Videoscard = ({ info }) => {
  if (!info) return <div>Loading...</div>;

  const { snippet, statistics } = info || {};
  const { channelTitle, title, thumbnails } = snippet || {};

  return (
    <div className="  overflow-hidden">
      <img
        className="w-full h-60 object-cover rounded-xl"
        alt="thumbnail"
        src={thumbnails?.medium?.url}
      />
      <div className="p-2">
        <h3 className="font-semibold text-sm md:text-base line-clamp-2 m-1">
          {title}
        </h3>
        <p className="text-gray-500 text-3xl md:text-sm font-medium m-1">{channelTitle}</p>
        <p className="text-gray-500 text-xs md:text-sm font-medium m-1">
          {statistics?.viewCount} Views
        </p>
      </div>
    </div>
  );
};

export default Videoscard;
