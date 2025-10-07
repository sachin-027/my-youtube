import React from "react";
import { Provider } from "react-redux";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Body from "./Components/Body";
import Head from "./Components/Head";
import Maincontainer from "./Components/Maincontainer";
import WatchPage from "./Components/WatchPage";
import store from "./Utils/store";

const approuter = createBrowserRouter([
  {
    path: "/",
    element: (
      <>
        {" "}
        <Head /> <Body />
      </>
    ),
    children: [
      {
        path: "/",
        element: <Maincontainer />,
      },
      {
        path: "/watch",
        element: <WatchPage />,
      },
    ],
  },
]);

function App() {
  return (
    <Provider store={store}>
      {" "}
      <RouterProvider router={approuter} />{" "}
    </Provider>
  );
}

export default App;
