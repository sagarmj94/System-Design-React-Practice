import { SplitScreen } from "./components/split-screen";

const LeftSideCompo = () => {
  return <h1 style={{ backgroundColor: "red" }}>Left Side Content</h1>;
};
const RightSideCompo = () => {
  return <h1 style={{ backgroundColor: "yellow" }}>Right Side Content</h1>;
};
function App() {
  return (
    <>
      <SplitScreen
        Left={LeftSideCompo}
        Right={RightSideCompo}
        leftWidth={1}
        rightWidth={3}
      />
    </>
  );
}

export default App;
