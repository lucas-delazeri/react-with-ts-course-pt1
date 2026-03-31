function App() {

  // 1 - variables
  const name: string = "Lucas";
  const age: number = 19;
  const isWorking: boolean = true;

  // 2 - functions
  const userGreeting = (name: string): string => {
    return `Olá, ${name}!`;
  }

  return (
    <div className="App">
      <h1>TypeScript com React</h1>
      <h2>Nome: {name}</h2>
      <p>Idade: {age}</p>
      {isWorking ? 
        <p>Está trabalhando</p> : <p>Não está trabalhando</p>
      }    
      <h3>
        {userGreeting(name)}
      </h3>
    </div>
  );
}

export default App;
