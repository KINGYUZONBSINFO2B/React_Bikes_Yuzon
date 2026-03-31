import React from "react";

const Bikes = () => {
  return (
    <>
      <section id="Bikes" className="bg-gray-200 py-16">
        <h2 className="text-2xl font-bold text-center mb-8">Our Bikes</h2>
        {/* wrapper */}
        <div className="md:grid md:grid-cols-3 grid:items-center">
          <div className="p-4 hover:-translate-y-1 duration-300 cursor-pointer">
            <div className=" shadow-lg rounded-lg bg-white ">
              <img
                className="overflow-hidden w-[500px] h-[200px] md:w-[587px]      object-cover rounded-t-xl"
                src="https://images.unsplash.com/photo-1677182738617-12369c8ccfcb?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                alt=""
              />
              <h3 className="text-xl font-bold p-4">Mountain Bike</h3>
            </div>
          </div>
          <div className="p-4 hover:-translate-y-1 duration-300 cursor-pointer">
            <div className=" shadow-lg rounded-lg bg-white ">
              <img
                className="overflow-hidden w-[500px] h-[200px] md:w-[587px] object-cover  object-center rounded-t-xl"
                src="https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?q=80&w=1122&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                alt=""
              />
              <h3 className="text-xl font-bold p-4">Road Bike</h3>
            </div>
          </div>
          <div className="p-4 hover:-translate-y-1 duration-300 cursor-pointer">
            <div className=" shadow-lg rounded-lg bg-white ">
              <img
                className="overflow-hidden w-[500px] h-[200px] md:w-[587px] object-cover  object-center rounded-t-xl"
                src="https://images.unsplash.com/photo-1620802051782-725fa33db067?q=80&w=1169&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                alt=""
              />
              <h3 className="text-xl font-bold p-4">Electric Bike</h3>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Bikes;
