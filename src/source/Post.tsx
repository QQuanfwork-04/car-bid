import { useState, type FormEvent, type FormEventHandler } from "react";
import { Link } from "react-router-dom";

function Post() {
  const API_BASE_URL = "http://127.0.0.1:4000";
  const [make, setMake] = useState("");
  const [model, setModel] = useState("");
  const [year, setYear] = useState<number>(2020);
  const [price, setPrice] = useState<number>(0);
  const [mileageKm, setMileageKm] = useState<number>(42000);
  const [fuel, setFuel] = useState("petrol");
  const [transmission, setTransmission] = useState("automatic");
  const [bodyType, setBodyType] = useState("sedan");
  const [location, setLocation] = useState({ city: "", state: "" });
  const [description, setDescription] = useState("");
  const [tag, setTag] = useState("offers_welcome");
  const [selectedFiles, setSelectedFiles] = useState("http://example.com/default-image.jpg");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const token = localStorage.getItem("carbid_token");
  async function handlePost(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    const title = `${make} ${model}`.trim();
    const payload = {
      make,
      model,
      title,
      year: Number(year),
      price: Number(price),
      mileageKm: Number(mileageKm),
      fuel,
      transmission,
      bodyType,
      location: {
        city: location.city,
        state: location.state,
      },
      images: [selectedFiles],
      description,
      tag: "offers_welcome",
    };

    try {
      const res = await fetch(`${API_BASE_URL}/api/cars`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Không thể đăng xe");
      }
      setLocation({ city: "", state: "" });
      setMake("");
      setModel("");
      setDescription("");
      setPrice(0);
      setMileageKm(0);
      setFuel("petrol");
      setYear(2020);
      setSuccess("Đăng xe thành công");
      setBodyType("sedan");
      setTag("offers_welcome");
      setSelectedFiles("http://example.com/default-image.jpg");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Không thể kết nối tới máy chủ",
      );
    } finally {
      setLoading(false);
    }
    console.log("payload:", payload);
  }
  return (
    <div className="w-full h-full min-h-[700px] flex flex-col items-center">
      <h1>Post a Car</h1>
      <form
        onSubmit={handlePost}
        className=" w-fit flex justify-center items-center flex-col gap-3 mt-4"
      >
        {error && <p className="text-sm text-red-600">{error}</p>}
        {success && <p style={{ color: "green" }}>{success}</p>}
        <div className="flex flex-col gap-2 text-black items-start">
          <div className="grid grid-cols-[120px_1fr] items-center w-full max-w-100 gap-2.5 ">
            <label>Make: </label>
            <input
              id="car_make"
              value={make}
              onChange={(e) => setMake(e.target.value)}
              className="car_make border border-gray-300 rounded-md p-1"
              placeholder="ex: Toyota"
              required
            />
          </div>
          <div className="grid grid-cols-[120px_1fr] items-center w-full max-w-100 gap-2.5 ">
            <label>Model: </label>
            <input
              id="car_model"
              value={model}
              onChange={(e) => setModel(e.target.value)}
              className="car_model border border-gray-300 rounded-md p-1"
              placeholder="ex: Camry"
              required
            />
          </div>
          <div className="grid grid-cols-[120px_1fr] items-center w-full max-w-100 gap-2.5 ">
            <label>Price: </label>
            <input
              id="car_price"
              value={price}
              onChange={(e) => {
                const val = Number(e.target.value);
                setPrice(Number.isNaN(val) ? 0 : val);
              }}
              className="car_price border border-gray-300 rounded-md p-1"
              placeholder="ex: 20000"
              required
            />
          </div>
          <div className="grid grid-cols-[120px_1fr] items-center w-full max-w-100 gap-2.5 ">
            <label>Mileage (km): </label>
            <input
              id="car_mileage"
              value={mileageKm}
              onChange={(e) => {
                const val = Number(e.target.value);
                setMileageKm(Number.isNaN(val) ? 0 : val);
              }}
              className="car_mileage border border-gray-300 rounded-md p-1"
              placeholder="ex: 42000"
              required
            />
          </div>
          <div className="grid grid-cols-[120px_1fr] items-center w-full max-w-100 gap-2.5 ">
            <label>Year: </label>
            <input
              id="car_year"
              value={year}
              onChange={(e) => setYear(Number(e.target.value))}
              className="car_year border border-gray-300 rounded-md p-1"
              placeholder="ex: 2020"
              required
            />
          </div>
          <div className="grid grid-cols-[120px_1fr] items-center w-full max-w-100 gap-2.5 ">
            <label>fuel: </label>
            <select
              value={fuel}
              onChange={(e) => setFuel(e.target.value)}
              className="border border-gray-300 rounded-md p-1"
            >
              <option value="petrol">Petrol (Xăng)</option>
              <option value="diesel">Diesel (Dầu)</option>
              <option value="hybrid">Hybrid</option>
              <option value="electric">Electric (Điện)</option>
            </select>
          </div>
          <div className="grid grid-cols-[120px_1fr] items-center w-full max-w-100 gap-2.5 ">
            <label>Tag: </label>
            <select
              value={tag}
              onChange={(e) => setTag(e.target.value)}
              className="border border-gray-300 rounded-md p-1"
            >
              <option value="offers_welcome">Offers Welcome</option>
              <option value="negotiable">Negotiable</option>
              <option value="fixed_price">Fixed Price</option>
            </select>
          </div>
          <div className="grid grid-cols-[120px_1fr] items-center w-full max-w-100 gap-2.5 ">
            <label>Body Type: </label>
            <select
              value={bodyType}
              onChange={(e) => setBodyType(e.target.value)}
              className="border border-gray-300 rounded-md p-1"
            >
              <option value="">Select Body Type</option>
              <option value="sedan">Sedan</option>
              <option value="suv">SUV</option>
              <option value="truck">Truck</option>
            </select>
          </div>
          <div className="grid grid-cols-[120px_1fr] items-center w-full max-w-100 gap-2.5 ">
            <label>Description: </label>
            <textarea
              id="car_description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="car_description border border-gray-300 rounded-md p-1"
              placeholder="ex: This is a great car."
              required
            />
          </div>
          <div className="grid grid-cols-[120px_1fr] items-center w-fit max-w-100 gap-2.5 ">
            <label>Images: </label>
            <input
              type="text"
              id="car_images"
              className="car_images cursor-pointer"
              multiple
              accept="image/*"
              onChange={(e) =>
                setSelectedFiles(e.target.value)
              }
            />
          </div>
          <div className="grid grid-cols-[120px_1fr] items-center w-full max-w-100 gap-2.5 ">
            <label>Transimission: </label>
            <input
              id="car_transmission"
              value={transmission}
              onChange={(e) => setTransmission(e.target.value)}
              className="car_transmission border border-gray-300 rounded-md p-1"
              placeholder="ex: Toyota"
              required
            />
          </div>
          <div className="grid grid-cols-[120px_1fr] items-center w-full max-w-100 gap-2.5 ">
            <label>Location: </label>
            <br></br>
            <label>City: </label>
            <input
              id="car_location"
              value={location.city}
              onChange={(e) =>
                setLocation((prev) => ({ ...prev, city: e.target.value }))
              }
              className="car_location border border-gray-300 rounded-md p-1"
              placeholder="ex: Toyota"
              required
            />
            <label>State: </label>
            <input
              id="car_location"
              value={location.state}
              onChange={(e) =>
                setLocation((prev) => ({ ...prev, state: e.target.value }))
              }
              className="car_location border border-gray-300 rounded-md p-1"
              placeholder="ex: Toyota"
              required
            />
          </div>
        </div>
        <div className="flex flex-col items-center justify-center gap-2">
          <button
            className="mt-2 w-30 h-11.25 border rounded-3xl bg-violet-400 duration-300 ease-out hover:bg-violet-500 text-white font-bold cursor-pointer hover:[text-shadow:1px_1px_2px_black,0_0_25px_blue,0_0_5px_darkblue]"
            type="submit"
            disabled={loading}
          >
            ADD
          </button>
          <Link to="/Profile" className="text-black hover:text-blue-500">
            {" "}
            Back to Profile{" "}
          </Link>
        </div>
      </form>
    </div>
  );
}
export default Post;
