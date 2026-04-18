import { Card } from "./components/Card";
import { Header } from "./components/Header/Header";
import { Provider } from "./components/ui/provider"

function App() {
  return (
    <Provider>
      <Header />
      <Card />
    </Provider>
  );
}

export default App;
