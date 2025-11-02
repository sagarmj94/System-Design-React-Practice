import { SplitScreen } from "./components/split-screen";

const LeftSideCompo = ({ title }) => {
  return <h1 style={{ backgroundColor: "red" }}>{title}</h1>;
};
const RightSideCompo = ({ title }) => {
  return <h1 style={{ backgroundColor: "yellow" }}>{title}</h1>;
};
function App() {
  return (
    <>
      <SplitScreen leftWidth={1} rightWidth={3}>
        <LeftSideCompo title={"Right"} />
        <RightSideCompo title={"Left"} />
      </SplitScreen>
    </>
  );
}

export default App;
