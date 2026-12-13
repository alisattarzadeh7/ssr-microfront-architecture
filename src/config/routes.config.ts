const microAppRoutes = {
  sampleOne: import.meta.env.SAMPLE_ONE_URL ?? 'http://localhost:4101',
  sampleTwo: import.meta.env.SAMPLE_TWO_URL ?? 'http://localhost:4102',
};

export default microAppRoutes;
