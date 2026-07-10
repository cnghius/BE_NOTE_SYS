import express from 'express';
import authRoute from './routes/auth.route.js'
import { databaseConfig, swaggerDocs, env } from './configs/index.js';
import customerRoute from './routes/customer.route.js'
import permissionRoute from './routes/permission.route.js'
import accountRoute from "./routes/account.route.js"
import cors from 'cors' 
const app = express();
app.use(cors())
app.use(express.json())
databaseConfig()
swaggerDocs(app)
app.use("/api/auth", authRoute);
app.use("/api/customers", customerRoute)
app.use("/api/roles", permissionRoute)
app.use("/api/account", accountRoute)
app.listen(env.PORT, () => {
  console.log(`Ứng dụng đang chạy tại http://localhost:${env.PORT}`);
});