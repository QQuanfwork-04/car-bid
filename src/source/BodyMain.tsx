import Catagory from "./components/Catagories";
import Live from "./components/Live";
import Typecar from "./components/Type";
import type {HeroCard, Strips } from "./types"

interface BodyProps {
  heroCard: HeroCard[];
  strips: Strips[];

}

const Body = ({ heroCard, strips }: BodyProps) => {
  return (
    <section className="main_content">
      <Live card={heroCard} />
      <Typecar strip={strips}/>
      <Catagory />
    </section>
  );
};
export default Body;
