import Header from "./Header";
import Body from "./BodyMain";
import { heroCards, strips, carsList } from "../constant";

function Home () {
    return(
         <>
        <Header />
        <Body heroCard={heroCards} strips={strips} cars={carsList} />
        </>
    )
}
export default Home;