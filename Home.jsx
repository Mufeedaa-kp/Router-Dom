import { useNavigate } from "react-router-dom"
function Home(){
  const navigate = useNavigate()
  const handlelogout = (e) => {
    e.preventDefault()
    navigate("/Login")
  }
  return(
    <>
    <h2>Welcome home page</h2>
    <h2>you have successfully logged in </h2>
    <form onSubmit={handlelogout}>
      <button type="submit">Logout</button>
    </form>
    </>
  )2
}
export default Home