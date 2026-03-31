import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import FirstComponents from './components/FirstComponents';
import SecondComponents from './components/SecondComponents';
import Destructoring, { Category } from './components/Destructoring';
import State from './components/State';

const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement
);
root.render(
  <React.StrictMode>
    <App />
    <FirstComponents/>
    <SecondComponents name='Lucas'/>
    <Destructoring title='How to train youre dragon' content='book about dragons' commentsQty={3} tags={['Fantasy ', 'Adventure ', 'Vikings']} category={Category.TS}/>
    <State/>
  </React.StrictMode>
);
