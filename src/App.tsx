import React, {createContext} from 'react';
import Context from './components/Context';

 type textOrNull = string | null;

  type fixed = "Isso" | "Ou" | "Aquilo";

  // context
  interface IAppContext {
    language: string,
    framework: string,
    projects: number
  }

  export const AppContext = createContext<IAppContext | null>(null);

function App() {

  // 1 - variables
  const name: string = "Lucas";
  const age: number = 19;
  const isWorking: boolean = true;

  // 2 - functions
  const userGreeting = (name: string): string => {
    return `Olá, ${name}!`;
  }

  const myText: textOrNull = "Tem algum texto aqui";
  let mySecondText: textOrNull = null;

  const testingFixed: fixed = "Isso";

  // context
  const contextValue: IAppContext = {
    language: "JavaScript",
    framework: "React",
    projects: 5,
  }

  return (
    <AppContext.Provider value={contextValue}>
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
        {myText && 
          <p>Tem texto na variável</p>
        }
        {mySecondText &&
          <p>Tem texto na segunda variável</p>}
        <Context />
      </div>
    </AppContext.Provider>
  );
}

export default App;
