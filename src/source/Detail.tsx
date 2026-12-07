import { useEffect, useState } from "react";
import Header from "./Header";
import type { CarListing } from "./types";
import { Link, useParams } from "react-router-dom";
import Offer from "./FormOffer";
const API_BASE_URL = "http://localhost:4000";
const defaultImage =
  "https://png.pngtree.com/png-vector/20231220/ourmid/pngtree-3d-car-white-blank-template-car-repair-icons-car-png-image_11299566.png";
const Detail = () => {
  const token = localStorage.getItem("carbid_token");
  const { id } = useParams<{ id: string }>();
  const [car, setCar] = useState<CarListing | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [isOfferOpen, setIsOfferOpen] = useState<boolean>(false);
  const [userId, setUserId] = useState<string | null>(null);
  useEffect(() => {
    async function getIdCar() {
      if (!id) {
        setError("Car ID is not available.");
        setLoading(false);
        return;
      }
      try {
        const res = await fetch(`${API_BASE_URL}/api/cars/${id}`, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        });
        const data = await res.json();
        if (!res.ok) {
          throw new Error(data.message || "Failed to fetch car data");
        }
        setCar(data);
        console.log("Fetched car data:", data);
        console.log("SellerId: ", data.seller.id);
      } catch (error) {
        setError(
          error instanceof Error ? error.message : "Failed to fetch car data",
        );
        console.log("Error: ", error);
      } finally {
        setLoading(false);
      }
    }
    getIdCar();
  }, [id]);
  useEffect(() => {
    async function getIdUser() {
      if (!token) return;
      try {
        const res = await fetch(`${API_BASE_URL}/api/auth/me`, {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        const data = await res.json();
        if (!res.ok) {
          throw new Error(data.message || "Failed to fetch api");
        }
        setUserId(data.id);
        console.log("UserID: ", data.id);
      } catch (error) {
        setError(
          error instanceof Error ? error.message : "Failed to fetch user data",
        );
        console.log("Error: ", error);
      } finally {
        setLoading(false);
      }
    }
    getIdUser();
  }, []);
  if (loading) return <div className="p-8">Đang tải thông tin xe...</div>;
  if (error) return <div className="p-8 text-red-500">Lỗi: {error}</div>;
  if (!car) return <div className="p-8">Không có dữ liệu xe.</div>;
  function handleOfferClick() {
    if (userId === null) {
      alert("Khong xac dinh duoc nguoi dung");
      return;
    }
    const isSeller =
      userId !== null && String(userId) === String(car?.seller.id);
    if (isSeller) {
      alert("Bạn không thể gửi offer cho xe của mình.");
      return;
    }

    setIsOfferOpen(true);
  }
  return (
    <>
      <Header />
      <div className="w-full flex flex-col">
        <div className="breadcrums text-left pl-[120px]">
          <Link to="/">Home</Link> / <span>{car?.title}</span>
        </div>
        <div className="w-full flex items-center justify-center gap-8">
          <div className="car-image flex w-fit justify-between items-center mt-[20px]">
            <div className="flex flex-col justify-between items-start w-[200px]">
              <div className="block border mb-2">
                <img src={car.images[0] || defaultImage} alt={car.title} />
              </div>
              <div className="block border mb-2">
                <img src={car.images[0] || defaultImage} alt={car.title} />
              </div>
              <div className="block border mb-2">
                <img src={car.images[0] || defaultImage} alt={car.title} />
              </div>
            </div>
            <div className="flex w-fit items-center h-fit justify-around">
              <button>&#10094;</button>
              <img
                className="w-fit"
                src={car.images[0] || defaultImage}
                alt={car.title}
              />
              <button>&#10095;</button>
            </div>
          </div>
          <div className="car-info text-black">
            <div className="flex items-center justify-center w-[175px] h-[40px] border-2 border-gray-400 rounded-4xl">
              <div className="live-dot w-[10px] h-[10px] bg-black rounded-[50%] inline-block mt-0.75 mr-0.5">
                {" "}
              </div>
              <p className="uppercase text-[15px]">{car.tag}</p>
            </div>
            <div className="w-full mt-2 text-left">
              <h2 className="mb-2">{car.title}</h2>
              <p className="text-gray-400">
                {car.year}-{car.location.city},{car.location.state}
              </p>
              <div className="car-atribute grid-cols-2 border">
                <span>MileAge{car.mileageKm} KM</span>
                <p>Fuel {car.fuel} </p>
                <p>Gearbox {car.transmission}</p>
                <p>Body {car.bodyType}</p>
                <p>Colour {car.model}</p>
                <p>Owner 1</p>
                <p>
                  Seller {car.seller.id} - {car.seller.name}
                </p>
                <p>Status: {car.status} </p>
              </div>
            </div>
          </div>
        </div>
        <div className="current-bid">
          <p>Current - bid </p>
          <div className="btn flex items-center justify-center gap-4">
            <button onClick={handleOfferClick} type="button">
              Make Offer
            </button>
            <button>Buy Now</button>
          </div>
          {isOfferOpen && <Offer onClose={() => setIsOfferOpen(false)} />}
        </div>
      </div>
    </>
  );
};
export default Detail;
