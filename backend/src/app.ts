import express from "express";
import userRoutes from "./modules/users/users.routes";

const app = express();

app.use(express.json());
app.use(express.urlencoded({extended: true}));

app.get("/api/v1/health", (_req, res) => {
  res.json({ data: { status: "ok" } });
});

app.use("/api/v1/users", userRoutes);


export default app;
