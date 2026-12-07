import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import type { CarListing } from "./types";

interface OfferProps {
  onClose: () => void;
}
const API_BASE_URL = "http://localhost:4000";
const defaultImage =
  "https://png.pngtree.com/png-vector/20231220/ourmid/pngtree-3d-car-white-blank-template-car-repair-icons-car-png-image_11299566.png";
const Offer = ({ onClose }: OfferProps) => {
  const { id } = useParams<{ id: string }>();
  const [car, setCar] = useState<CarListing | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [amount, setAmount] = useState<number>();
  const [message, setMessage] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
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
            Authorization: `Bearer ${localStorage.getItem("carbid_token")}`,
          },
        });
        const data = await res.json();
        if (!res.ok) {
          throw new Error(data.message || "Failed to fetch car data");
        }
        setCar(data);
        console.log("Fetched car data:", data);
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
  async function postOffer(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!id) {
      setLoading(false);
      return;
    }
    try {
      const res = await fetch(`${API_BASE_URL}/api/cars/${id}/offers`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("carbid_token")}`,
        },
        body: JSON.stringify({ amount, message }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || "Hard to post");
      }
      setSuccess("Đã gửi offer thành công!!!");
      setAmount(data.amount);
      setMessage(data.message);
      console.log(typeof amount);
      console.log("Data:", data.amount);
      console.log("Data:", data.message);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Fail to load message");
    } finally {
      setLoading(false);
    }
  }
  function minusPercent(n: number) {
    return Math.round((car?.price ?? 0) * (1 - n / 100));
  }
  function handleMinusPercent(n: number) {
    const ans = Math.round((car?.price ?? 0) * (1 - n / 100));
    setAmount(ans);
  }
  if (loading)
    return <div className="p-8">Đang tải thông tin để offer ...</div>;
  return (
    <>
      <form onSubmit={postOffer}>
        {error && <p className="text-sm text-red-600">{error}</p>}
        {success && <p style={{ color: "green" }}>{success}</p>}
        <div className="w-[490px] h-fit mx-auto mt-[25px] flex flex-col border rounded-[15px]">
          <div className="flex items-start justify-between">
            <p className="text-black text-2xl m-4">Make an offer</p>
            <button
              className="rounded-full border-transparent hover:border-solid hover:border-red-400 hover:text-red-400 hover:bg-red-100  hover:transition-all m-1"
              type="button"
              onClick={onClose}
            >
              X
            </button>
          </div>
          <div className="flex flex-col justify-center items-center">
            <div className="w-[450px] h-[75px] gap-[12px] p-[8px] mt-[10px] mb-[18px] flex items-center border rounded-[20px]">
              <div className="car-img w-fit border ml-2 bg-amber-500 rounded-2xl">
                <img
                  src={car?.images[0] || defaultImage}
                  alt={car?.title}
                  className="w-[75px]"
                />
              </div>
              <div className="car-f flex flex-col ml-2 items-start">
                <div className="text-black text-[25px] font-semibold">
                  {car?.title}
                </div>
                <div className="">
                  <p>Listed at ${car?.price}</p>
                </div>
              </div>
            </div>
            <div className="make offer flex flex-col items-start">
              <p> Your Offer </p>
              <div className="flex flex-col items-baseline  w-full">
                <div className=" text-4xl pb-[10px] pt-[4px] border-b-2 ml-[5px]">
                  <span>$</span>
                  <input
                    type="number"
                    name=""
                    id=""
                    value={amount}
                    className="w-[400px]"
                    onChange={(e) => {
                      e.preventDefault;
                      setAmount(Number(e.target.value));
                    }}
                  />
                </div>
                <p>Must be lower than the listed price of ${car?.price}.</p>
              </div>
              <div className="flex justify-between min-h-[44px] w-full flex-1 mt-[15px]">
                <button
                  type="button"
                  className="rounded-3xl"
                  onClick={() => handleMinusPercent(5)}
                >
                  -5% ${minusPercent(5).toLocaleString()}{" "}
                </button>
                <button
                  type="button"
                  className="rounded-3xl"
                  onClick={() => handleMinusPercent(8)}
                >
                  -8% ${minusPercent(8).toLocaleString()}
                </button>
                <button
                  type="button"
                  className="rounded-3xl"
                  onClick={() => handleMinusPercent(10)}
                >
                  -10% ${minusPercent(10).toLocaleString()}
                </button>
              </div>
              <div className="message mt-3 w-full text-left">
                <p className="uppercase mb-[8px]!">
                  Message to seller (optional)
                </p>
                <textarea
                  placeholder="Hi Minh, I can pick it up this weekend"
                  value={message ?? ""}
                  className="border box-border w-full h-[80px] p-3 resize-none rounded-[20px]"
                  onChange={(e) => {
                    setMessage(String(e.target.value));
                  }}
                />
              </div>
            </div>
          </div>
          <button className="rounded-2xl m-1" type="submit" disabled={loading}>
            Send Offer
          </button>
          <button
            className="rounded-2xl m-1"
            type="button"
            onClick={onClose}
          >
            Cancel
          </button>
        </div>
      </form>
    </>
  );
};
export default Offer;
