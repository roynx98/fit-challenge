
import { ExploreChallenges } from "./components/exploreChallenges";
import { Hero } from "./components/hero";

import style from "./Home.module.css"; 

export const Home = () => {
  return (
    <div className={style.container}>
      <Hero />
      <ExploreChallenges />
    </div>
  );
};
