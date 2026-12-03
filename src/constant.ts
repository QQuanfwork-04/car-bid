import type { HeroCard, Strips} from "./source/types";
export const heroCards: HeroCard[] = [
  {
    id: 1,
    left: "2%",
    top: "28%",
    rot: -19,
    bg: "linear-gradient(to bottom, #f6bb84, #e37333)",
    body: "#FFFF",
    z: 1,
  },
  {
    id: 2,
    left: "19%",
    top: "12%",
    rot: -8,
    bg: "linear-gradient(to bottom, #c3cce8, #7e8daa)",
    body: "black",
    z: 2,
  },
  {
    id: 3,
    left: "39%",
    top: "1%",
    rot: -1,
    bg: "linear-gradient(to bottom, #eaa7b4, #eda0ad)",
    body: "#800020",
    z: 3,
  },
  {
    id: 4,
    left: "59%",
    top: "10%",
    rot: 7,
    bg: "linear-gradient(to bottom, #cfacf5, #ab58f0)",
    body: "#dabdf7",
    z: 4,
  },
  {
    id: 5,
    left: "77%",
    top: "25%",
    rot: 17,
    bg: "linear-gradient(to bottom , #d9fbb4, #9fba7e)",
    body: "#d9f5cc",
    z: 5,
  },
];

export const strips: Strips[] = [
  {
    id: 1,
    grow: "scale-105",
    bg: "linear-gradient(to bottom, #FFE4E6, #FDA4AF)",
    label: "Sedan",
    quantity: 12,
  },
  {
    id: 2,
    grow: "scale-100",
    bg: "linear-gradient(to bottom, #E0F2FE, #7DD3FC)",
    label: "SUV",
    quantity: 8,
  },
  {
    id: 3,
    grow: "scale-110",
    bg: "linear-gradient(to bottom, #EDE9FE, #A78BFA)",
    label: "Coupe",
    quantity: 5,
  },
  {
    id: 4,
    grow: "scale-100",
    bg: "linear-gradient(to bottom, #CCFBF1, #2DD4BF)",
    label: "Electric",
    quantity: 15,
  },
  {
    id: 5,
    grow: "scale-105",
    bg: "linear-gradient(to bottom, #FFEDD5, #FB923C)",
    label: "Hatchback",
    quantity: 7,
  },
];



export default { heroCards, strips};
