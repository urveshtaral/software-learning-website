const getImagePrefix = () => {
  return import.meta.env.PROD
    ? "/E-learning"
    : "";
};

export { getImagePrefix };
