const Volunteer = () => {
  return (
    <section className="py-28 bg-volunteer-bg bg-no-repeat bg-cover">
      <div className="container mx-auto lg:max-w-screen-xl px-4">
        <div className="text-center">
          <h2 className="text-3xl font-medium text-white mb-6">
            Become a Volunteer
          </h2>

          <p className="text-base text-white lg:max-w-[60%] mx-auto mb-6">
            Lorem ipsum dolor sit amet, consectetur adipiscelit. Nam malesu
            dolor sit amet, consectetur adipiscelit.
          </p>

          <div className="flex justify-center">
            <a
              href="#"
              className="text-white bg-gradient-to-r from-red-500 to-yellow-400 px-7 py-5 border border-transparent hover:border-red-500 hover:text-red-500 rounded"
            >
              Donate now
            </a>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Volunteer;
