import { UserContext } from "./userContext";
import { PageContext } from "./pageContext";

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
