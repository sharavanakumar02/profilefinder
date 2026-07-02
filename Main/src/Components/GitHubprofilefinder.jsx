import React from 'react'
import { useState } from 'react'
import { useRef } from 'react'
const GitHubprofilefinder = () => {
  const [information, setinformation] = useState({});
  // const [search, setsearch] = useState("");
  const inputref = useRef("");
  const[loading,setloading]=useState(false)
  function searching() {
    const username=inputref.current.value;
    if (username.trim() == '') {
      return alert('please enter a valid username');
    }
    setloading(true);
    // setsearch(username);
    setinformation({});
    fetch(`https://api.github.com/users/${username}`)
      .then((response) => {
        if (!response.ok) {
          throw new Error(`ApI request failed ${response.status}`);
        }
        return response.json()
      }).then((data) => {setinformation(data);setloading(false);}).catch((error) =>{setloading(false);alert(error.message);})
  }

  return (
    <div className='container'>
      <div class='inner-container'>
        <h1>GitHub Profile Finder</h1>
        <input type='text' placeholder='Enter Github Username' ref={inputref}></input>
        <button onClick={searching}>Get profile</button>
        {loading && <p>Loading...</p>}
        <div>
            {information.login && <ul style={{ listStyleType: 'none' }}>
            <li><img className='img1'src={information.avatar_url}></img></li>
            <li>{information.login}</li>
            <li>{information.name}</li>
            <li>{information.followers}</li>
            <li>{information.following}</li>
           </ul> }
        </div>
      </div>
    </div>
  )
}

export default GitHubprofilefinder

