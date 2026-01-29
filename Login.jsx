import { useNavigate } from "react-router-dom"
function Login(){
  const navigate=useNavigate()
  const handleLogin = (e) => {
    e.preventDefault()
    navigate("/Home")
  }
  
  return (
    <>
    <h2>Login</h2>
    <form onSubmit={handleLogin}>
      <input placeholder="username" />
      <input placeholder="password" type="password"/>
      <button type="submit">Login</button>
      
      </form>
    </>
  )

}
export default Login
