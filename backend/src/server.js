const express = require("express");
const app = require("./app");

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server is up and running athttp://localhost:${PORT}`);
});
