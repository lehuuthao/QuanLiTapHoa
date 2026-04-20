import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import helmet from 'helmet';
const app = express();
app.use(cors());
app.use(morgan('combined'));
app.use(helmet());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
import router from './modules/router/index.js';


// router
app.use("/api/v1", router);


//error handle



// Define routes here
export default app;