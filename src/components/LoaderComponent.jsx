import React, { useEffect, useState } from "react";

const LoaderComponent = () => {

  const [progress, setProgress] = useState(0);

  useEffect(() => {

    const interval = setInterval(() => {

      setProgress((prev) => {

        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }

        return prev + 10;
      });

    }, 300);

    return () => clearInterval(interval);

  }, []);

  return (
    <>
      <style>
        {`
          @keyframes moveStripes {
            from {
              background-position: 0 0;
            }

            to {
              background-position: 40px 0;
            }
          }

          .stripe-animation {
            background-image: linear-gradient(
              135deg,
              rgba(255,255,255,0.4) 25%,
              transparent 25%,
              transparent 50%,
              rgba(255,255,255,0.4) 50%,
              rgba(255,255,255,0.4) 75%,
              transparent 75%,
              transparent
            );

            background-size: 40px 40px;

            animation: moveStripes 1s linear infinite;
          }
        `}
      </style>

      <div className="flex flex-col items-center justify-center min-h-screen bg-black gap-4">

        <div className="text-white text-xl font-semibold">
          Cargando... {progress}%
        </div>

        <div className="w-[300px] h-[24px] bg-[#1b1b1b] rounded-full p-[4px] overflow-hidden">

          <div
            className="relative h-full rounded-full overflow-hidden bg-gradient-to-r from-orange-500 via-orange-400 to-orange-600 transition-all duration-300"
            style={{ width: `${progress}%` }}
          >

            <div className="absolute inset-0 stripe-animation opacity-30" />

          </div>

        </div>

      </div>
    </>
  );
};

export default LoaderComponent;