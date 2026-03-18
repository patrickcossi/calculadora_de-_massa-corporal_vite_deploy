import { Data} from './Data/Data';
import ImcTable from './Components/ImcTable';
import { useState } from 'react'

import ImcCalc from './Components/ImcCalc'
import './App.css'


function App() {
  const calcImc = (e, height, weight) => {
    e.preventDefault();

    if (!height || !weight) return;

    const heightFloat = +height.replace(",", ".");
    const weighFloat = +weight.replace(",", ".");

    const imcResult = (weighFloat / (heightFloat * heightFloat)).toFixed(1);

    setImc(imcResult);

    Data.forEach((item) => {
      if (imcResult >= item.min && imcResult <= item.max) {
        setInfo(item.info);
        setInfoClass(item.infoClass);
      }
    });
    if (!info)return;
  };


  const resetCalc = (e) => {
    e.preventDefault();
    
    setImc("");
    setInfo("");
    setInfoClass("");
  };

  const [imc, setImc] = useState("");
  const [info, setInfo] = useState("");
  const [infoClass, setInfoClass] = useState("");

  return <div className="container">
    {!imc ? (<ImcCalc calcImc={calcImc} />) :
      (<ImcTable
         Data={Data}
          imc={imc}
           info={info} 
           infoClass={infoClass} 
           resetCalc={resetCalc}/>)
    }
  </div>

}

export default App
