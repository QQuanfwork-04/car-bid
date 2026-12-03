import { Link, useNavigate} from "react-router-dom";
import { useState, type FormEvent, useEffect} from "react";
function Login({ onChangeToken }: { onChangeToken: (token: string | null) => void }) {
  const API_BASE_URL = "http://127.0.0.1:4000"
 const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  
  

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setLoading(true);
    console.log("FormEmail", email);
    console.log("FormPassword", password);
    try {
      const res = await fetch(`${API_BASE_URL}/api/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      }) 
      const data = await res.json();
      if (!res.ok){
        throw new Error(data.message || "Email or password is false")
      }
      if(data.user){
        localStorage.setItem("carbid_user", JSON.stringify(data.user));
      }
      if(data.token) {
        localStorage.setItem("carbid_token", data.token);
        console.log("Fetched pagination data:", data.pagination);
        onChangeToken(data.token);
      }
      navigate("/" , { replace: true });
    }
    
    catch (error){
      setError(
        error instanceof Error ? error.message: "Not be able to connect to server"
      )
    }
    finally {
      setLoading(false);
    }
  }
  
  return (
    <div className="w-full h-fit min-h-screen flex items-center justify-center relative overflow-hidden text-white">
      <img
        src="/src/assets/pexels-aboodi-18435520.jpg"
        className="w-full absolute h-full object-cover brightness-50 inset-0 mask-[linear-gradient(to_bottom,black_30%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_bottom,black_30%,transparent_100%)]"
      />
      <div className="w-225 h-fit relative bg-black/30">
        <h3 className="text-white!">Log In CarBid Account Now !!</h3>
        <p>
          <i>
            To join a transparent car buying and auction community – Place your
            bid in seconds.
          </i>
        </p>
        <form
          onSubmit={handleSubmit}
          className="flex flex-col items-center leading-2 gap-3 m-6 h-max font-bold"
        >
          {error && <p className = "text-sm text-red-600">{error}</p>}
          <div className="grid grid-cols-[120px_1fr] items-center w-full max-w-100 gap-2.5 ">
            <label>Email: </label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="email border-2  bg-linear-to-br from-slate-900/60 via-slate-800/45 to-slate-950/65  hover:bg-black/50 py-2 px-3.5 rounded-2xl "
              placeholder="Input your email"
              required
            />
          </div>

          <div className="grid grid-cols-[120px_1fr] items-center w-full max-w-100 gap-2.5 ">
            <label>Password: </label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="password border-2  bg-linear-to-br from-slate-900/60 via-slate-800/45 to-slate-950/65  hover:bg-black/50 py-2 px-3.5 rounded-2xl"
              placeholder="Input your password"
              required
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-30 h-11.25 border rounded-3xl bg-violet-400 duration-300 ease-out hover:bg-violet-500 text-white font-bold cursor-pointer hover:[text-shadow:1px_1px_2px_black,0_0_25px_blue,0_0_5px_darkblue]"
          >
            Login
          </button>
          <p>
            If you don't have account,{" "}
            <Link to="/register" className="text-black hover:text-blue-500">
              {" "}
              Sign Up{" "}
            </Link>
          </p>
          <br></br>
        </form>
      </div>
    </div>
  );
}
export default Login;


