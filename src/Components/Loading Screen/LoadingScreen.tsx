import React from 'react'

const LoadingScreen = () => {
  return <React.Fragment>

    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
          <div className="text-center">
            <div className="relative w-24 h-24 mx-auto mb-8">
              <div className="absolute inset-0 border-4 border-indigo-200 rounded-full"></div>
              <div className="absolute inset-0 border-4 border-transparent border-t-indigo-600 rounded-full animate-spin"></div>
              <div
                className="absolute inset-3 border-4 border-transparent border-t-blue-400 rounded-full animate-spin"
                style={{
                  animationDuration: "1s",
                  animationDirection: "reverse",
                }}
              ></div>

              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-3 h-3 bg-indigo-600 rounded-full animate-pulse"></div>
              </div>
            </div>
            <div className="flex justify-center gap-2 mt-6">
              <div
                className="w-2 h-2 bg-indigo-600 rounded-full animate-bounce"
                style={{ animationDelay: "0ms" }}
              ></div>
              <div
                className="w-2 h-2 bg-indigo-600 rounded-full animate-bounce"
                style={{ animationDelay: "150ms" }}
              ></div>
              <div
                className="w-2 h-2 bg-indigo-600 rounded-full animate-bounce"
                style={{ animationDelay: "300ms" }}
              ></div>
            </div>
          </div>
        </div>

  </React.Fragment>
}

export default LoadingScreen