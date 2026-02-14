export const QuickStart = () => {
  return (
    <div className="pb-10 md:scroll-m-[180px] scroll-m-28" id="start">

      <h3 className="text-black text-2xl font-semibold mt-8">
        Quick Start
      </h3>

      {/* Requirements */}
      <div className="p-6 rounded-md border mt-6 border-dark_border border-opacity-60">
        <h6 className="text-black text-lg font-medium">1. Requirements</h6>

        <p className="text-base font-medium text-muted text-opacity-60">
          Before proceeding, install latest stable{" "}
          <a href="https://nodejs.org/" className="text-primary">
            Node.js
          </a>
        </p>

        <h6 className="mt-4 mb-2 text-black font-medium text-base">
          Recommended environment:
        </h6>

        <ul className="list-disc text-muted text-opacity-60 ps-6">
          <li>Node.js 20+</li>
          <li>npm 10+</li>
        </ul>
      </div>

      {/* Install */}
      <div className="p-6 rounded-md border mt-6 border-dark_border border-opacity-60">
        <h6 className="text-black text-lg font-medium">2. Install</h6>

        <p className="text-base font-medium text-muted text-opacity-60">
          Open project folder and install dependencies.
        </p>

        <div className="py-4 px-3 rounded-md bg-dark_grey mt-4">
          <p className="text-sm text-black/60">
            <span className="text-yellow-500">cd</span> project-folder
          </p>
          <p className="text-sm text-black/60 mt-2">npm install</p>
        </div>
      </div>

      {/* Start */}
      <div className="p-6 rounded-md border mt-6 border-dark_border border-opacity-60">
        <h6 className="text-black text-lg font-medium">3. Start</h6>

        <p className="text-base font-medium text-muted text-opacity-60 mb-4">
          Run the development server:
        </p>

        <div className="py-4 px-3 rounded-md bg-dark_grey">
          <p className="text-sm text-black/60">npm run dev</p>
        </div>

        <p className="text-base font-medium text-muted text-opacity-60 my-4">
          App will run at:
          <span className="font-semibold"> http://localhost:5173</span>
        </p>

        <div className="py-4 px-3 rounded-md bg-dark_grey">
          <p className="text-sm text-black/60">{"> vite"}</p>
          <p className="text-sm text-black/60 mt-1">
            {"Local: http://localhost:5173"}
          </p>
        </div>
      </div>

      {/* Build */}
      <div className="p-6 rounded-md border mt-6 border-dark_border border-opacity-60">
        <h6 className="text-black text-lg font-medium">
          4. Build / Deployment
        </h6>

        <p className="text-base font-medium text-muted text-opacity-60 mb-4">
          Create production build:
        </p>

        <div className="py-4 px-3 rounded-md bg-dark_grey">
          <p className="text-sm text-black/60">npm run build</p>
        </div>

        <p className="text-base font-medium text-muted text-opacity-60 mt-6">
          Production files will be generated in the <b>dist</b> folder.
        </p>
      </div>

    </div>
  );
};
