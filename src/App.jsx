import { SmallAuthorListItems } from "./components/authors/SmallListItems";
import { LargeAuthorListItems } from "./components/authors/LargeListItems";
import { RegularList } from "./components/lists/Regular";
import { authors } from "./data/authors";

function App() {
  return (
    <>
      <RegularList
        items={authors}
        sourceName={"authors"}
        ItemComponent={SmallAuthorListItems}
      />
      <RegularList
        items={authors}
        sourceName={"authors"}
        ItemComponent={LargeAuthorListItems}
      />
    </>
  );
}

export default App;
