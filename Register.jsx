import { useNavigate } from "react-router-dom"
function Register(){
  const navigate=useNavigate()

  const handleRegister=(e) => {
    e.preventDefault()
    navigate("/Login")
  }

  return(
    <>
    <h2>Register</h2>
    <form onSubmit={handleRegister}>
      <input  placeholder="username" />
      <input placeholder="email" />
      <input placeholder="password" />
      <button type="submit">Register</button>
    </form>
    </>
  )
}
export default Register

