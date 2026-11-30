import './App.css'
import Header from './component/Header'
import Building from './component/Building'

function App() {
  return(
    <main className='app'>
    
      <Header
      title = "ELVA"
      description="엘레베이터 운행 최적화 시스템"
      />
      <Building/>
    </main>

  )
}
export default App