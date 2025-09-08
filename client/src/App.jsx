import WagonWheel from "./WagonWheel ";

// here is the jeson like data which get from the backend side after fetching the api
const shotsData = [
  { runType: "6", direction: "long-on", angle: 120, distance: 140 },
  { runType: "4", direction: "cover", angle: 60, distance: 130 },
  { runType: "1", direction: "mid-wicket", angle: 100, distance: 70 },
  { runType: "4", direction: "point", angle: 30, distance: 120 },
];

function App() {
  return (
    <div className="flex justify-center items-center h-screen">
      <WagonWheel shots={shotsData} />
    </div>
  );
}

export default App;
