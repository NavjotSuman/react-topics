import { Button } from "./components/Button";

const App = () => {
  
  const counter = "Loading..."

  return (
    <>
      <h1>{counter}</h1>

      <span>This is span</span>
    {/* Button(102,260) */}
      <Button  value={'Read Me'} bgColor={'red'} />
      <Button value={'Click Me'} bgColor={'yellow'} textColor={'red'} />
      <Button value={'Subscribe'} />
    </>
  );
};

export default App;
