export const LogoConfiguration = () => {
  return (
    <>
      <h3 className="text-xl font-semibold mt-8 text-black">
        Logo
      </h3>

      <div className="p-6 rounded-md border mt-4 border-dark_border border-opacity-60">

        <p className="text-base font-medium text-muted text-opacity-60 flex lg:flex-row flex-col">
          1. Change logo here:
          <span className="font-semibold text-base overflow-x-auto ms-2">
            src/components/Header/Logo.jsx
          </span>
        </p>

        <div className="py-4 px-3 rounded-md bg-dark_grey mt-8">
          <div className="text-sm text-gray-400 space-y-1">

            <p>{`<Link to="/">`}</p>
            <p>{`  <img`}</p>
            <p>{`    src="/images/logo/logo.svg"`}</p>
            <p>{`    alt="logo"`}</p>
            <p>{`    style={{ maxWidth: "160px", height: "auto" }}`}</p>
            <p>{`  />`}</p>
            <p>{`</Link>`}</p>

          </div>
        </div>

      </div>
    </>
  );
};
