import './App.css';
import Message from './components/Message';
import Formulaire from './components/Formulaire';
import { useState } from 'react';
import { useParams } from 'react-router-dom';


function App() {

  let { login } = useParams();
  const [pseudo, setPseudo] = useState(login);
  const [messages, setMessages] = useState({});

  const addMessage = message => {
    // Copie du state Messages en vue d'ajouter le nouveau message
    const newMessages = {...messages};
    newMessages[`message-${Date.now()}`] = message;
    setMessages(newMessages);
  }
  /*
    state message : 
    [
      'message-1216154989' => 
      {
        pseudo: 'user',
        message: text 
      }
      'message-1216154990' => 
      {
        pseudo: 'bot',
        message: text 
      }
    ]
      
    
  */
  return (
    <div className="box">
      <div>
        <div className="messages">
          <Message />
          <Message />
          <Message />
        </div>
      </div>
      <Formulaire />
    </div>
  );
}

export default App;
