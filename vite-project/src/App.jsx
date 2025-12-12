import { useState } from 'react';
import reactLogo from './assets/react.svg';
import viteLogo from '/vite.svg';
import './App.css';
import FunctionComponent from './FunctionComponent';

function App() {
  const [ImagePath, setImagePath] = useState(null);

  const GetData = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();

      reader.onload = () => {
        console.log(reader.result);  
      };

      reader.readAsDataURL(file);

      const path = URL.createObjectURL(file);
      setImagePath(path);
    }
  };

  return (
    <>
      <input type="file" onChange={GetData} />
      {ImagePath && (
        <div>
          <img src={ImagePath} alt="Uploaded" width="300px" height="300px" />
        </div>
      )}

      <FunctionComponent />
    </>
  );
}

export default App;