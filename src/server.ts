import app from "./index.js";
import mongoose from "mongoose";
main().catch((err) => console.log(err));
async function main() {
  await mongoose.connect(process.env.DATABASE_URL as string);

  app.listen(process.env.PORT, () => {
    console.log(`Example app listening on port ${process.env.PORT}`);
  });
}
