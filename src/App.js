import LinksNav from "./links/links";
import DataLibrary from "./personalLibrary/library";
import { HeaderStyle, LibraryStyle, LibraryPersonalStyle } from "./styles";

function App() {
  return (
    <HeaderStyle>
      <LibraryStyle>
        <h2>Librería</h2>
        <LinksNav></LinksNav>
      </LibraryStyle>
      <LibraryPersonalStyle>
        <h2>Libreria Personal</h2>
        <DataLibrary></DataLibrary>
      </LibraryPersonalStyle>
    </HeaderStyle>
  );
}

export default App;
