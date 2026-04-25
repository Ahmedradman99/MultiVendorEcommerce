// import { Response } from "express";

// export const setCookie = (res: Response, name: string, value: string) =>
//   res.cookie(name, value, {
//     httpOnly: true,
//     secure: true,
//     sameSite: "none",
//     maxAge: 7 * 24 * 60 * 60 * 1000, // 7days
//   });

import { Response } from "express";

export const setCookie = (
  res: Response,
  name: string,
  value: string
) => {
  res.cookie(name, value, {
    httpOnly: true,
    secure: false, // اجعلها true في production
    sameSite: "lax",
    path: "/",
    maxAge:
      name.includes("refresh")
        ? 7 * 24 * 60 * 60 * 1000
        : 15 * 60 * 1000,

    // maxAge: name === "refresh_token"
    //   ? 7 * 24 * 60 * 60 * 1000
    //   : 15 * 60 * 1000,
  });
};
