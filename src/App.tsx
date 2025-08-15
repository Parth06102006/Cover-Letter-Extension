import Generator from './components/Generator'
import Profile from './components/Profile'
import { HashRouter,Routes,Route} from 'react-router-dom'
import './App.css'
import { ResumeContextProvider } from './context/contextResume'
import { OpenAiKeyContextProvider } from './context/contextOpenAIKey'

function App() {

  return (
    <>
    <OpenAiKeyContextProvider>
      <ResumeContextProvider>
          <HashRouter>
          <Routes>
              <Route path='/' element={<Generator/>}/>
              <Route path='/profile' element={<Profile/>}/>
            </Routes>
          </HashRouter>
      </ResumeContextProvider>
    </OpenAiKeyContextProvider>
    </>
  )
}

export default App
