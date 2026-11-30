const AuthError = ({ message }) => {
  return (
    <div className="w-full h-svh flex items-center justify-center">
      <div className="w-full h-full flex flex-col items-center justify-center bg-black text-white p-6 text-center">
        <h1 className="text-2xl font-bold mb-3">Authentication Error</h1>
        <p className="mb-4">{message}</p>
        <button
          onClick={() => window.location.reload()}
          className="bg-white text-black px-4 py-2 rounded"
        >
          Retry
        </button>
      </div>
    </div>
  );
};

export default AuthError;