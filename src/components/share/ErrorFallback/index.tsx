import React from "react";

function ErrorFallback({ error, resetErrorBoundary }) {
  return (
    <div className="flex items-center justify-center w-full h-screen">
      <div>
        <p className="text-xl text-red-500">Something went wrong:</p>
        {/* <pre className="mt-4">{error.message}</pre> */}
        <button
          onClick={resetErrorBoundary}
          className="mt-4 px-4 py-2 text-white bg-yellow-600 rounded-md"
        >
          Try again
        </button>
      </div>
    </div>
  );
}

export default ErrorFallback;
