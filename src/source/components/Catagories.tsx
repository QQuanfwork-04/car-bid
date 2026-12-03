import { useEffect, useState } from "react";
import type { CarListing, Pagination, CarListingsResponse } from "../types";
//import { useEffect } from 'react';
import { Link, useNavigate } from "react-router-dom";

const API_BASE_URL = "http://127.0.0.1:4000";
const defaultImage =
  "https://png.pngtree.com/png-vector/20231220/ourmid/pngtree-3d-car-white-blank-template-car-repair-icons-car-png-image_11299566.png";
const Catagory = () => {
  const navigate = useNavigate();
  const [cars, setCars] = useState<CarListing[]>([]);
  const [pagination, setPagination] = useState<Pagination | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = pagination ? pagination.totalPages : 1;
  useEffect(() => {
    async function fetchData() {
      try {
        const res = await fetch(
          `${API_BASE_URL}/api/cars?page=${currentPage}&limit=12`,
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${localStorage.getItem("carbid_token")}`,
            },
          },
        );
        const data = await res.json();
        console.log("Fetched car data:", data);
        if (!res.ok) {
          throw new Error(data.message || "Failed to fetch car data");
        }
        setCars(data.data);
        setPagination(data.pagination);
      } catch (error) {
        console.error(error);
      } finally {
        console.log("Data fetched successfully");
      }
    }

    fetchData();
  }, [currentPage]);
  function handleClickCar(carId: CarListing["id"]) {
    navigate(`/detail/${carId}`);
  }
  return (
    <div className="car_categories relative w-full h-250.5 !box-content max-w-[1240px] mx-auto pt-[120px] pb-[80px] px-[32px]">
      <div className="w-full h-19.25 flex items-end justify-between gap-[16px] mb-[36px] ">
        <div className="w-fit h-[77px] text-start">
          <h3 className=" h-[48px]">Fresh on the lot</h3>
          <p>128 cars available</p>
        </div>
        <div className="flex w-[206px] h-[44px] justify-start items-center gap-[8px] text-[14px]">
          <p>Sort </p>
          <select className="w-[171px] h-[44px] border border-[#E4E4E1] rounded-[999px] px-[16px] bg-white text-black font-medium">
            <option value="">Newest</option>
            <option value="">Previous</option>
            <option value=""></option>
          </select>
        </div>
      </div>
      <div className="car_cat_frame grid grid-cols-[repeat(auto-fill,minmax(320px,1fr))] gap-[24px] w-full">
        {cars.map((c) => (
          <Link
            onClick={() => {
              handleClickCar(c.id);
            }}
            key={c.id}
            to={`/detail/${c.id}`}
            className="car_categories_info underline-none block p-[10px] w-[377px] h-full rounded-[32px] text-inherit shadow-[0_1px_0_rgba(0,0,0,0.04),0_30px_50px_-34px_rgba(0,0,0,0.25)] "
          >
            <div className="car_cat_frame relative h-60 rounded-3xl overflow-hidden ">
              <img src={c.images[0] || defaultImage} alt={c.title} />
              <span className="car_tag absolute top-[14px] left-[14px] py-[5px] px-[12px] rounded-[999px] bg-black/[0.72] text-white text-[12px] font-medium">
                {c.tag}
              </span>
              <span className="car_price absolute bottom-[14px] left-[14px] py-[8px] px-[16px] rounded-[999px] bg-white/[0.91] text-black text-[20px] leading-[-0.03em] font-medium">
                {c.price}
              </span>
            </div>
            <div className="car_cat_info w-[349px] h-[93px] flex pt-[18px] px-[14px] pb-[12px] items-center justify-between gap-[12px]">
              <div className="car_info_left block w-[247px] text-start min-w-0">
                <h4>{c.title}</h4>
                <p className="!mb-[12px] leading-tight text-[14px]">
                  {c.year} - {c.mileageKm} km - {c.fuel} - {c.transmission}
                </p>
                <span className="w-auto leading-tight h-auto text-[13px]">
                  {c.seller.name} - {c.seller.location.city} -{" "}
                  {c.seller.location.state}
                </span>
              </div>
              <span className=" car_info_right flex-none w-[44px] h-[44px] rounded-[50%] bg-black flex items-center justify-center">
                <svg
                  color="white"
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <path d="M5 17.59L15.59 7H9V5h10v10h-2V8.41L6.41 19 5 17.59z" />
                </svg>
              </span>
            </div>
          </Link>
        ))}
      </div>

      <div>
        <nav className="Pagination flex justify-center items-center gap-2 mt-14">
          <button
            className="min-h-11 py-0 px-4.5 rounded-full border border-[#E4E4E1] bg-[#FFFFFF] text-[#0B0B0C] disabled:opacity-40"
            onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
          >
            Previous
          </button>
          {Array.from({ length: totalPages }, (_, index) => {
            const pageNum = index + 1;
            return (
              <button
                key={pageNum}
                onClick={() => setCurrentPage(pageNum)}
                className={`min-w-11 min-h-11 rounded-full font-bold text-sm transition ${
                  currentPage === pageNum
                    ? "bg-black text-white border-none shadow-md"
                    : " bg-white text-black hover:bg-gray-200"
                }`}
              >
                {pageNum}
              </button>
            );
          })}
          <button
            className="min-h-11 py-0 px-4.5 rounded-full border border-[#E4E4E1] bg-[#FFFFFF] text-[#0B0B0C] disabled:opacity-40"
            onClick={() =>
              setCurrentPage((prev) => Math.min(prev + 1, totalPages))
            }
            disabled={currentPage === totalPages}
          >
            {" "}
            Next{" "}
          </button>
        </nav>
      </div>
    </div>
  );
};
export default Catagory;
