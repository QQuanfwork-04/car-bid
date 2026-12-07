import { useEffect, useState } from "react";
import Header from "./Header";
import { useNavigate } from "react-router-dom";
const API_BASE_URL = "http://127.0.0.1:4000";
const Profile = () => {
    const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [location, setLocation] = useState({ city: "", state: "" });
  const [cars, setCars] = useState<[]>([]);
  const token = localStorage.getItem("carbid_token");
  const [id, setId] = useState("");
  useEffect(() => {
    
    fetch(`${API_BASE_URL}/api/auth/me`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => res.json())
      .then((data) => {
        setName(data.name);
        setEmail(data.email);
        setLocation(data.location);
        setId(data.id)
      })
      .catch((err) => console.error(err));
  }, []);
  function handleAdd() {
    navigate("/Post")
  }

  return (
    <>
      <Header />
      <div className="">
        <p>FullName:{name}</p>
        <p>Email: {email}</p>
        <p>Location: {location.city}, {location.state}</p>
        <p>Id: {id}</p>
        <button onClick={handleAdd}>
            + Add new car
        </button>
      </div>
    </>
  );
};
export default Profile;
