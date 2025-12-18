import { UserContext } from "contexts/userContext";
import { PageContext } from "contexts/pageContext";

export const AppContext = ({
  children,
  userId,
  setUserId,
  page,
  changePage,
}) => {
  return (
    <UserContext value={{ userId, setUserId }}>
      <PageContext value={{ page: page, changePage: changePage }}>
        {children}
      </PageContext>
    </UserContext>
  );
};
