import "./App.css";
import { descending } from "d3";
import Barplot from "./Barplot";

const data = [
  { count: 6, name: "Hantavirus" },
  { count: 7, name: "Tularemia" },
  { count: 7, name: "Dengue" },
  { count: 9, name: "Ebola" },
  { count: 11, name: "E. coli" },
  { count: 15, name: "Tuberculosis" },
  { count: 17, name: "Salmonella" },
  { count: 18, name: "Vaccinia" },
  { count: 54, name: "Brucella" },
];

const sortedData = data.slice().sort((a, b) => descending(a.count, b.count));

const width = 1000;
const height = 600;
const barColor = "#306D9C";
const barHighlightColor = "#306D9C";
const gridColor = "#929292";
const tickColor = "#242424";

function App() {
  return (
    <Barplot
      data={sortedData}
      width={width}
      height={height}
      barColor={barColor}
      barHighlightColor={barHighlightColor}
      gridColor={gridColor}
      tickColor={tickColor}
    />
  );
}

export default App;
