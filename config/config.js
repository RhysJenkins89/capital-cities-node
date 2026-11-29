const config = {
  port: process.env.PORT || 3000,
  corsOrigin:
    process.env.NODE_ENV === "production"
      ? "https://cities.rhysjenkins.uk"
      : "http://localhost:5173",
};

module.exports = config;
