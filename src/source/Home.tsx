import Header from "./Header";
import Body from "./BodyMain";
import { heroCards, strips} from "../constant";
import { Navigate } from "react-router-dom";

function Home({ isValid }: { isValid: boolean | null }) {
  if (!isValid) {
    return <Navigate to="/login" replace />;
  }

  return (
    <>
      <Header />
      <Body heroCard={heroCards} strips={strips} />
    </>
  );
}
export default Home;
