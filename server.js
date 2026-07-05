import express from "express";
import dotenv from "dotenv";
import{ connectDB as connectDataBase} from  "./db.js"
import authRoute from "./routes/auth.routes.js";
import cookieParser from "cookie-parser";
import ejs from "ejs";
import path from "path";
import { fileURLToPath } from "url";
import findWeather from "./services/openSdk.js"
// import authenticate from "./middleware/authenticate.js";
dotenv.config();


const app = express();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// middleware
app.use(express.urlencoded({extended: true}));
app.use(express.json());

// static folder
app.use(express.static(path.join(__dirname, "public")));
app.use(cookieParser());

//view engine
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));


// routers
app.use("/user", authRoute);

app.get("/", (req, res) => {
    res.send("all set");
});

// app.get("/testing", authenticate ,async(req, res) => {
//     res.send("testing the website");
// })

app.get("/home", (req, res) => {
    res.render("home.ejs");
});

app.post("/search", async(req, res) => {
    const {city} = req.body;

    const result = await findWeather(city);
    console.log(result);
    res.json({
        message: result
    });
});


connectDataBase();

app.listen(8000, () => {
    console.log("server is working");
});

