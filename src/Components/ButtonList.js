import React from 'react';
import Button from './Button';

const ButtonList = () => {
  const buttonNames = [
    "All", "Live", "Gaming", "Music", "Football",
    "Songs", "Cricket", "News", "ReactJS",
    "JavaScript", "NFL", "Cooking"
  ];

  return (
    <div className="p-4  sticky ">
      <div className="flex overflow-x-auto no-scrollbar space-x-3 p-2">
        {buttonNames.map((name, index) => (
          <Button key={index} name={name} />
        ))}
      </div>
    </div>
  );
};

export default ButtonList;
