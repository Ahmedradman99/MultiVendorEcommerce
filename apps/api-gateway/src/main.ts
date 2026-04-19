/**
 * This is not a production server yet!
 * This is only a minimal backend to get started.
 */

import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import proxy from 'express-http-proxy';
import rateLimit from 'express-rate-limit';
import swaggerUi from 'swagger-ui-express';
import axios from 'axios';
import cookieParser from 'cookie-parser';
import initializeSiteConfig from './libs/initializeSiteConfig';
// import * as path from 'path';

const app = express();

app.use(cors({
  origin: ["http://localhost:3000"],
  allowedHeaders: ["Authorization", "Content-Type"],
  credentials: true
})
);
app.use(morgan('dev'));
app.use(express.json({ limit: "100mb" }));
app.use(express.urlencoded({ limit: "100mb", extended: true }));
app.use(cookieParser());
app.set('trust proxy', 1);
// app.use('/assets', express.static(path.join(__dirname, 'assets')));

// Apply rate limiting to all requests
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: (req: any) => (req.user ? 1000 : 100),
  message: 'Too many requests from this IP, please try again later.',
  standardHeaders: true,
  legacyHeaders: true,
  keyGenerator: (req: any) => req.ip,
});
app.use(limiter);



app.get('/gateway-health', (req, res) => {
  res.send({ message: 'Welcome to api-gateway!' });
});

app.use('/product', proxy("http://localhost:6002"));
app.use('/', proxy("http://localhost:6001"));


const port = process.env.PORT || 8080;
const server = app.listen(port, () => {
  console.log(`Listening at http://localhost:${port}/api`);

  try {
    initializeSiteConfig();
    console.log("Site config initialized successfully!");
  } catch (error) {
    console.error("Failed to initialize site config:", error);
  }
});
server.on('error', console.error);







///////////////////////////






// import express from 'express';
// import cors from 'cors';
// import morgan from 'morgan';
// import proxy from 'express-http-proxy';
// import rateLimit from 'express-rate-limit';
// import cookieParser from 'cookie-parser';

// const app = express();

// // إعدادات الحماية والـ CORS
// app.use(cors({
//   origin: ["http://localhost:4200"],
//   allowedHeaders: ["Authorization", "Content-Type"],
//   credentials: true
// }));

// app.use(morgan('dev'));
// app.use(express.json({ limit: "100mb" }));
// app.use(express.urlencoded({ limit: "100mb", extended: true }));
// app.use(cookieParser());

// // لضمان قراءة الـ IP بشكل صحيح خلف البروكسي
// app.set('trust proxy', 1);

// // حل مشكلة IPv6 ValidationError التي ظهرت لك
// const limiter = rateLimit({
//   windowMs: 15 * 60 * 1000,
//   max: (req: any) => (req.user ? 1000 : 100),
//   message: 'Too many requests from this IP, please try again later.',
//   standardHeaders: true,
//   legacyHeaders: false,
//   validate: { trustProxy: false },
//   keyGenerator: (req: any) => req.ip || '127.0.0.1',
// });
// app.use(limiter);

// // مسار فحص حالة البوابة
// app.get('/gateway-health', (req, res) => {
//   res.send({ message: 'Welcome to api-gateway!' });
// });

// // توجيه الطلبات لخدمة الأوث (المنفذ 3000)
// app.use('/api/auth', proxy("http://localhost:3000", {
//   proxyReqPathResolver: (req) => {
//     return req.url;
//   }
// }));

// // تثبيت المنفذ على 6001
// const port = 6001;
// const server = app.listen(port, () => {
//   console.log(`🚀 Gateway is running at http://localhost:${port}`);
// });

// server.on('error', console.error);
