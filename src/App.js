import Footer from "./components/Footer";
import Header from "./components/Header";
import MenuHeader from "./components/MenuHeader";
import MenuItem from "./components/MenuItem";
import MenuList from "./components/MenuList";
import { pizzaData } from "./data";

const App = () => {
  return (
    <div className="container">
      <Header />
      <MenuHeader />
      <MenuList>
        {pizzaData.map((data, i) => (
          <MenuItem {...data} key={i} />
        ))}
      </MenuList>
      <Footer />
    </div>
  );
};

export default App;
