import { Home } from "components/pages/home";
import { Challenges } from "components/pages/challenges";
import { Leaderboard } from "components/pages/leaderboard";
import { NavBar } from "components/common/navBar";
import { Activity, useState, useTransition } from "react";

import style from "./App.module.css";
import { AppContext } from "contexts/appContext";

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
      <NavBar />
      <div className={style.pageContainer}>
        {/* Use Activity to mantain user's state when change pages, rendergin low proiory udateds whne the page is no active*/}
        <Activity mode={page === "home" ? "visible" : "hidden"}>
          <Home queryParms={queryParms} />
        </Activity>
        <Activity mode={page === "challenges" ? "visible" : "hidden"}>
          <Challenges queryParms={queryParms} />
        </Activity>
        <Activity mode={page === "leaderboard" ? "visible" : "hidden"}>
          <Leaderboard />
        </Activity>
      </div>
    </AppContext>
  );
}
