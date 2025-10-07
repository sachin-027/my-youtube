import React from "react";

const commentData = [
  {
    name: "sachin kushwaha",
    text: "lorem ipsum jdnww wejfew wekjfwewkjjwe jwdwkw ",
    replies: [],
  },
  {
    name: "sachin kushwaha",
    text: "lorem ipsum jdnww wejfew wekjfwewkjjwe jwdwkw ",
    replies: [
      {
        name: "sachin kushwaha",
        text: "lorem ipsum jdnww wejfew wekjfwewkjjwe jwdwkw ",
        replies: [
          {
            name: "sachin kushwaha",
            text: "lorem ipsum jdnww wejfew wekjfwewkjjwe jwdwkw ",
            replies: [],
          },
        ],
      },
    ],
  },
  {
    name: "sachin kushwaha",
    text: "lorem ipsum jdnww wejfew wekjfwewkjjwe jwdwkw ",
    replies: [],
  },
  {
    name: "sachin kushwaha",
    text: "lorem ipsum jdnww wejfew wekjfwewkjjwe jwdwkw ",
    replies: [],
  },
];

const Comment = ({ data }) => {
  const { name, text } = data;

  return (
    <div className="flex items-start bg-gray-50 dark:bg-gray-800 shadow-sm rounded-lg p-3 my-3 w-full max-w-3xl">
      <img
        className="w-10 h-10 rounded-full object-cover mr-3"
        alt="user"
        src="https://www.iconpacks.net/icons/2/free-user-icon-3296-thumb.png"
      />
      <div className="flex flex-col">
        <p className="font-semibold text-gray-800 dark:text-gray-200 text-sm sm:text-base">{name}</p>
        <p className="text-gray-700 dark:text-gray-300 text-sm sm:text-base">{text}</p>
      </div>
    </div>
  );
};

const CommentList = ({ comments }) => {
  return comments.map((comment, index) => (
    <div key={index}>
      <Comment data={comment} />
      <div className="pl-6 sm:pl-10 border-l-2 border-gray-300 dark:border-gray-600 ml-5">
        <CommentList comments={comment.replies} />
      </div>
    </div>
  ));
};

const CommentsContainer = () => {
  return (
    <div className="m-5 p-4 sm:p-6 bg-white dark:bg-gray-900 rounded-lg shadow-lg w-full">
      <h1 className="text-xl sm:text-2xl font-bold mb-4 text-gray-900 dark:text-white">
        Comments
      </h1>
      <CommentList comments={commentData} />
    </div>
  );
};

export default CommentsContainer;
