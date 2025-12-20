import { Home } from "components/pages/home";
import { Challenges } from "components/pages/challenges";
import { Leaderboard } from "components/pages/leaderboard";
import { NavBar } from "components/common/navBar";
import { useState, useTransition } from "react";

import style from "./App.module.css";
import { AppContext } from "./AppContext";

export const App = () => {
  // Use a transtions to change pages without blocking the UI, when the page content is heavy.
  // It'l trigger exra re-renders, but the main thread will stay responsive while the transition is ongoin, improginv UX.
  const [_, startTransition] = useTransition();

  // // It's ok to re-render child components when the page or user changes, beacuse they should react to those changes.
  const [page, setPage] = useState("home");
  const [queryParms, setQueryParms] = useState({});
  const [userId, setUserId] = useState(1);

  const changePage = (newPage, params = {}) => {
    startTransition(() => {
      // Bathch state updates to avoid multiple re-renders.
      setPage(newPage);
      setQueryParms(params);
    });
  };

  return (
    // Use context to avoid prop drilling to pass the user.
    <AppContext {...{ userId, setUserId, page, changePage }}>
      <div className={style.pageContainer}>
        {page === "home" && <Home queryParms={queryParms} />}
        {page === "challenges" && <Challenges queryParms={queryParms} />}
        {page === "leaderboard" && <Leaderboard />}
      </div>
      <NavBar />
    </AppContext>
  );
};
