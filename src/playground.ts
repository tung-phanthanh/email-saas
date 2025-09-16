import { db } from "./server/db";

await db.user.create({
  data: {
    emailAddress: "test@gmail.com",
    fullName: "Tung Phan",
  },
});


console.log("done");
