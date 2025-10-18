import Users from './components/users/Users';
import './App.css';
import { useEffect, useState } from 'react';
import Success from './components/success/Success';

function App() {
  const [users,setUsers] = useState([]);
  const [searchValue,setSearchValue]=useState('');
  const [invites,setInvites]= useState([]);
  const [success,setSuccess] = useState(false);

  const onClickSendInvites =()=>{
    setSuccess(true)
  }

  const onClickInvite =(id)=>{
    if(invites.includes(id)){
      setInvites(prev=>prev.filter(ch=> ch !== id))
    }else{
      setInvites(prev=>[...prev,id]);
    }
  }

  useEffect(()=>{
    fetch('https://reqres.in/api/users', {
          headers: {
            'x-api-key': 'reqres-free-v1'
          }
        })
          .then(res => res.json())
          .then(json => setUsers(json.data))
  },[]);
  const onChangeValue = (event) =>{
    setSearchValue(event.target.value);
  }
  return (
    <div className="main">
      {
        success ? <Success count={invites.length}/> :
      <Users 
        items={users}
        onChangeValue={onChangeValue}
        searchValue={searchValue}
        invites={invites}
        onClickInvite={onClickInvite}
        onClickSendInvites={onClickSendInvites}
        />
      }

    </div>
  );
}

export default App;
