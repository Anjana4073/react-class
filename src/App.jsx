import React from 'react'
import ClassComponent from './components/classComponent'
import ClassCount from './components/ClassCount'
import Mounting from './lifeCycleMethods/Mounting'
import Updating from './lifeCycleMethods/Updating'
import Unmount from './lifeCycleMethods/Unmount'

function App() {
  return (
    <div>
      {/* <ClassComponent/> */}
      {/* <ClassCount/> */}
      {/* <Mounting/> */}
      {/* <Updating/> */}
      <Unmount/>
    </div>
  )
}

export default App