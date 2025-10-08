import React, { useEffect } from "react";
import { useDispatch } from "react-redux";
import { closeMenu } from "../Utils/appSlice";
import { useSearchParams } from "react-router-dom";
import CommentsContainer from "./CommentsContainer";
import LiveChat from "./LiveChat";

const WatchPage = () => {
  const [searchParams] = useSearchParams();
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(closeMenu());
  }, [dispatch]);

  return (
    <div className="flex flex-col w-full px-4 sm:px-6 lg:px-10 py-4">
      {/* Video + Chat Container */}
      <div className="flex flex-col lg:flex-row w-full">
        {/* Video Section */}
        <div className="flex-1 flex justify-center items-center">
          <iframe
            className="w-full aspect-video max-w-[1100px] rounded-xl shadow-md"
            src={`https://www.youtube.com/embed/${searchParams.get("v")}`}
            title="YouTube video player"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          ></iframe>
        </div>

        <div className="lg:w-[380px] xl:w-[420px] w-full mt-6 lg:mt-0 lg:ml-6">
          <LiveChat />
        </div>
      </div>

     
      <div className="mt-8 w-full max-w-[1100px]">
      <CommentsContainer />
    </div>
    </div>
  );
};

export default WatchPage;
