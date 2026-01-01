const protectedRoutes = require("./src/routes/protectedRoutes");

app.use("/api/protected", protectedRoutes);
