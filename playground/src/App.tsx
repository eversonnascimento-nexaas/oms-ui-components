import { Button, Logo, RocketIcon, Input, DatePickerInput } from "oms-ui-components";
import "./App.css";
import { SpinnerIcon } from "./assets/spinner";
import { useForm } from "react-hook-form";

function App() {
  const { control } = useForm();

  return (
    <main className="main">
      {/* <Button style={{cursor: "pointer"}} variant="primary" size="md" loading={true} icon={<SpinnerIcon />}>
        Carregando
      </Button>
      <Button variant="outline" style={{cursor: "pointer"}} size="md">Carregando</Button>
      <Logo className="logo" />
      <RocketIcon style={{width: "60px", height: "260px"}} />
      <Input  type="text" name="name"  icon={<SpinnerIcon />} label="name" />*/}
      <div style={{width: "17rem"}}>

      <DatePickerInput control={control as any} name="date" label="Data de nascimento" icon={<i className="uil uil-calendar-alt text-[22px]"></i>}  />
      </div> 
      
    </main>
  );
}

export default App;
