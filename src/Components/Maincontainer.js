import React from 'react';
import ButtonList from './ButtonList';
import Videocontainer from './Videocontainer';
import { useSelector } from 'react-redux';

const Maincontainer = () => {
  const isMenuopen = useSelector((store) => store.app.isMenuopen);

  return (
    <div className={`${isMenuopen ? 'ml-56 md:ml-64 lg:ml-72' : 'ml-0'} transition-all duration-300`}>
      <ButtonList />
      <Videocontainer />
    </div>
  );
};

export default Maincontainer;