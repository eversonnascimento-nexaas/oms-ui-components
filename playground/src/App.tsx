import { Button, Logo, RocketIcon, Input } from "oms-ui-components";
import "./App.css";
import { SpinnerIcon } from "./assets/spinner";
function App() {
  return (
    <main className="main">
      <Button style={{cursor: "pointer"}} variant="primary" size="md" loading={true} icon={<SpinnerIcon />}>
        Carregando
      </Button>
      <Button variant="outline" style={{cursor: "pointer"}} size="md">Carregando</Button>
      <Logo className="logo" />
      <RocketIcon style={{width: "60px", height: "260px"}} />
      <Input  type="text" name="name"  icon={<SpinnerIcon />} label="name" />
    </main>
  );
}

export default App;
