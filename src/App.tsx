import UserList from './components/StudentList'
import './App.css'
import Header from './components/Header'

function App() {

  return (
    <div>
      <Header title='Student List' description='Api call' />
      <UserList />
    </div>
  )
}

export default App
