export const TypographyConfiguration = () => {
  return (
    <>
      <h3 className="text-xl font-semibold mt-8 text-black">
        Typography
      </h3>

      <div className="p-6 rounded-md border mt-4 border-dark_border border-opacity-60">
        <p className="text-base font-medium text-muted text-opacity-60">
          1. Import Poppins font from Google Fonts in your{" "}
          <span className="font-semibold text-base">index.html</span> or globals.css
        </p>

        <div className="py-4 px-3 rounded-md bg-dark_grey mt-8">

          <p className="text-sm text-gray-400 mb-3">
            In index.html head:
          </p>

          <p className="text-sm text-gray-400">
            {`<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap" rel="stylesheet">`}
          </p>

          <p className="text-sm text-gray-400 mt-4">
            Or in globals.css:
          </p>

          <p className="text-sm text-gray-400">
            {`@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap');`}
          </p>

        </div>
      </div>
    </>
  );
};
