import './App.css';
import React, { useState } from 'react'
import Navbar from './Components/Navbar';
import MemeComponent from './Components/MemeComponent';
import { Route, Routes, BrowserRouter as Router } from "react-router-dom";
import LoadingBar from 'react-top-loading-bar'


 const App =()=> {

const [Progress, setProgress] = useState(0)
 const apiKey=process.env.react_app_api
return (
      <div>
        <Router>
          <Navbar />
      <LoadingBar
        color='#f11946'
        height={3}
        progress={Progress}
        onLoaderFinished={() => setProgress(0)}
      />
          <Routes>
            {/* //providing key to remount it (fetch new data from the api) */}
            <Route exact path="/" element={<MemeComponent setProgress={setProgress} apiKey={apiKey} key="general" pagesize={6} country="us" category='General' />} />
            <Route exact path="/business" element={<MemeComponent setProgress={setProgress} apiKey={apiKey} key="business" pagesize={6} country="us" category='Business' />} />
            <Route exact path="/entertainment" element={<MemeComponent setProgress={setProgress} apiKey={apiKey} key="entertainment" country="us" category='Entertainment' />} />
            <Route exact path="/health" element={<MemeComponent setProgress={setProgress} apiKey={apiKey} key="health" pagesize={6} country="us" category='Health' />} />
            <Route exact path="/science" element={<MemeComponent setProgress={setProgress} apiKey={apiKey} key="science" pagesize={6} country="us" category='Science' />} />
            <Route exact path="/sports" element={<MemeComponent setProgress={setProgress} apiKey={apiKey} key="sports" pagesize={6} country="us" category='Sports' />} />
            <Route exact path="/technology" element={<MemeComponent setProgress={setProgress} apiKey={apiKey} key="technology" pagesize={6} country="us" category='Technology' />} />
            <Route exact path="/general" element={<MemeComponent setProgress={setProgress} apiKey={apiKey} key="general" pagesize={6} country="us" category='General' />} />
          </Routes>
        </Router>
      </div>
    )
}
export default  App;