import logo from './logo.svg';
import './App.css';
import { useEffect, useRef, useState } from 'react';
import axios, { all } from 'axios';
import DOMPurify from 'dompurify';

function App() {
  const [user, setUser] = useState(null);
  const [userId, setuserId] = useState("");
  const firstname = useRef();
  const lastname = useRef();
  const note = useRef();
  const [myNotes, setMyNotes] = useState([]);
  const [allNotes, setAllNotes] = useState('');

  useEffect(() => {
    const getAllNotes = async () => {
      const data = await axios.get('/notesposted.php');
      const htmlContent = DOMPurify.sanitize(data.data);
      setAllNotes(htmlContent);
      console.log(htmlContent);
    }

    getAllNotes();
  }, []);

  useEffect(() => {
    getNotes();
  }, [myNotes]);

  const getNotes = async () => {
    const data = await axios.get('/mynotes.php?id=' + userId);
    setMyNotes(data.data.notes);
    console.log(data);
  }

  const newUser = async () => {
    const headers = {
      'Content-type': 'application/x-www-form-urlencoded'
    }

    const data = await axios.post(
      'http://hyeumine.com/newuser.php',
      {
        firstname: firstname.current.value,
        lastname: lastname.current.value,
      },
      {headers},
    )

    setUser(data.data.user);
    setuserId(data.data.id)
    alert('User created successfully.')
  }

  const newNote = async () => {
    const headers = {
      'Content-type': 'application/x-www-form-urlencoded'
    }

    const noteText = note.current.value;
    if (!noteText) {
      alert("Note can't be empty.");
    }

    const data = await axios.post(
      'http://hyeumine.com/newnote.php',
      {
        id: userId,
        note: note.current.value,
      },
      {headers},
    )
    // alert("Note posted.");
  }

  return (
    <div className="App">
      {!userId ? 
        <div className='CreateUser'>
          <div><input type='text' ref={firstname} placeholder='First Name' /></div>
          <div><input type='text' ref={lastname} placeholder='Last Name' /></div>
          <button onClick={newUser}>Create User</button>
        </div>
        : 
        <div className='CreateNote'>
          <div><input type='text' ref={note} placeholder='Note' /></div>
          <button onClick={newNote}>Create Note</button>
          {myNotes ? 
          <div className='MyNotes'>
            <div>My Notes</div>
            {myNotes.map((notes, id) => {
              return <div className='NotesDetails' key={id}>
                {notes.map((details, id) => {
                  return <div key={id}>{details}</div>
                })}
              </div>
            })}
            </div> 
          : 
          <div>No new notes</div>
          }
        </div>
      }
      <div className='AllNotes' dangerouslySetInnerHTML={{ __html: allNotes }} />
    </div>
  );
}

export default App;
